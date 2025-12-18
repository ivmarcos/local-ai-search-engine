import styles from './StatusBanner.module.css';

interface StatusBannerProps {
  isConnected: boolean;
  hasModel: boolean;
}

export function StatusBanner({ isConnected, hasModel }: StatusBannerProps) {
  if (isConnected && hasModel) {
    return null;
  }

  return (
    <div className={styles.banner}>
      {!isConnected ? (
        <>
          <span className={styles.icon}>&#9888;</span>
          <div className={styles.content}>
            <strong>Ollama not detected</strong>
            <p>
              Make sure Ollama is running on your machine.{' '}
              <a
                href="https://ollama.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Ollama
              </a>
            </p>
          </div>
        </>
      ) : !hasModel ? (
        <>
          <span className={styles.icon}>&#9888;</span>
          <div className={styles.content}>
            <strong>Model not found</strong>
            <p>
              Run <code>ollama pull nomic-embed-text</code> to download the
              embedding model.
            </p>
          </div>
        </>
      ) : null}
    </div>
  );
}
