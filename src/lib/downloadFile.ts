/**
 * Triggers a reliable file download even for cross-origin URLs (e.g. Supabase Storage),
 * falling back to opening in a new tab if CORS blocks direct fetch (e.g. Google Drive).
 */
export async function downloadFile(url: string, filename: string): Promise<void> {
  if (!url) return;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
