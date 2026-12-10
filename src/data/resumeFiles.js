const resumeModules = import.meta.glob('/resume/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function getResumeDownloads() {
  const entries = Object.entries(resumeModules);
  if (entries.length === 0) return [];

  const mapped = entries.map(([filePath, url]) => {
    const fileName = filePath.split('/').pop() || 'resume.pdf';
    const upper = fileName.toUpperCase();

    let label = 'Download Resume';
    let downloadName = fileName;
    let priority = 2;

    if (entries.length > 1) {
      if (upper.includes('SDE')) {
        label = 'Download SDE Resume';
        downloadName = 'Sayujya_Deshpande_SDE_Resume.pdf';
        priority = 0;
      } else if (upper.includes('AIML') || upper.includes('ML')) {
        label = 'Download AI/ML Resume';
        downloadName = 'Sayujya_Deshpande_AIML_Resume.pdf';
        priority = 1;
      }
    }

    return { url, label, downloadName, priority };
  });

  return mapped.sort((a, b) => a.priority - b.priority);
}
