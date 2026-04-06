import { useEffect, useState } from "react";

export interface YoutubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  duration?: string;
}

function parseDuration(iso: string): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return "0:00";
  const h = parseInt(match[1] ?? "0");
  const m = parseInt(match[2] ?? "0");
  const s = parseInt(match[3] ?? "0");
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

export function useYoutubeVideos(maxResults = 4) {
  const [videos, setVideos] = useState<YoutubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
    const channelId = import.meta.env.VITE_YOUTUBE_CHANNEL_ID;

    console.log("YouTube API Key:", apiKey ? "✓ Configured" : "✗ Missing");
    console.log("YouTube Channel ID:", channelId ? "✓ Configured" : "✗ Missing");
    
    if (!apiKey || !channelId) {
      setError("Chave da API ou Channel ID não configurados.");
      setLoading(false);
      return;
    }

    const fetchVideos = async () => {
      try {
        // Playlist de uploads = channelId trocando "UC" por "UU"
        const playlistId = channelId.replace(/^UC/, "UU");

        // 1️⃣ Busca vídeos da playlist — custa 1 unidade
        const playlistRes = await fetch(
          `https://www.googleapis.com/youtube/v3/playlistItems` +
          `?key=${apiKey}&playlistId=${playlistId}&part=snippet&maxResults=${maxResults}`
        );
        const playlistData = await playlistRes.json();

        if (!playlistData.items?.length) throw new Error("Nenhum vídeo encontrado.");

        // 2️⃣ Extrai IDs para buscar duração
        const videoIds = playlistData.items
          .map((item: any) => item.snippet.resourceId.videoId)
          .join(",");

        // 3️⃣ Busca duração — custa 1 unidade
        const detailsRes = await fetch(
          `https://www.googleapis.com/youtube/v3/videos` +
          `?key=${apiKey}&id=${videoIds}&part=contentDetails`
        );
        const detailsData = await detailsRes.json();

        const durationMap: Record<string, string> = {};
        detailsData.items?.forEach((item: any) => {
          durationMap[item.id] = parseDuration(item.contentDetails.duration);
        });

        // 4️⃣ Combina os dados
        const mapped: YoutubeVideo[] = playlistData.items.map((item: any) => ({
          id: item.snippet.resourceId.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails?.high?.url ?? item.snippet.thumbnails?.default?.url,
          publishedAt: new Date(item.snippet.publishedAt).toLocaleDateString("pt-BR"),
          duration: durationMap[item.snippet.resourceId.videoId] ?? "–",
        }));

        setVideos(mapped);
      } catch (err) {
        setError("Erro ao carregar vídeos.");
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [maxResults]);

  return { videos, loading, error };
}