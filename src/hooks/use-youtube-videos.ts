import { useEffect, useState } from "react";

export interface YoutubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  duration: string; // 👈 novo campo
}

// 👇 Converte formato ISO 8601 (PT1H2M3S) para HH:MM:SS legível
function formatDuration(iso: string): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return "";
  const h = parseInt(match[1] ?? "0");
  const m = parseInt(match[2] ?? "0");
  const s = parseInt(match[3] ?? "0");

  if (h > 0)
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function useYoutubeVideos(maxResults = 4) {
  const [videos, setVideos] = useState<YoutubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
    const channelId = import.meta.env.VITE_YOUTUBE_CHANNEL_ID;

    console.log("API Key:", apiKey ? "✅" : "❌");
    console.log("Channel ID:", channelId ? "✅" : "❌");

    if (!apiKey || !channelId) {
      setError("Chave da API ou Channel ID não configurados.");
      setLoading(false);
      return;
    }

    const uploadsPlaylistId = channelId.replace(/^UC/, "UU");

    const fetchVideos = async () => {
      try {
        // 1️⃣ Busca os últimos vídeos da playlist (1 unidade)
        const playlistRes = await fetch(
          `https://www.googleapis.com/youtube/v3/playlistItems?key=${apiKey}&playlistId=${uploadsPlaylistId}&part=snippet&maxResults=${maxResults}`
        );
        const playlistData = await playlistRes.json();
        const playlistData = await playlistRes.json();

        if (!playlistData.items) throw new Error("Nenhum vídeo encontrado.");

        // 2️⃣ Extrai os IDs dos vídeos para buscar as durações
        const videoIds = playlistData.items
          .map((item: any) => item.snippet.resourceId.videoId)
          .join(",");

        // 3️⃣ Busca as durações em uma única chamada (1 unidade)
        const videosRes = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?key=${apiKey}&id=${videoIds}&part=contentDetails`
        );
        const videosData = await videosRes.json();

        // 4️⃣ Cria um mapa de ID → duração
        const durationMap: Record<string, string> = {};
        videosData.items?.forEach((item: any) => {
          durationMap[item.id] = formatDuration(item.contentDetails.duration);
        });

        // 5️⃣ Combina os dados
        const mapped: YoutubeVideo[] = playlistData.items.map((item: any) => ({
          id: item.snippet.resourceId.videoId,
          title: item.snippet.title,
          thumbnail:
            item.snippet.thumbnails.high?.url ??
            item.snippet.thumbnails.default?.url,
          publishedAt: new Date(item.snippet.publishedAt).toLocaleDateString(
            "pt-BR"
          ),
          duration: durationMap[item.snippet.resourceId.videoId] ?? "",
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