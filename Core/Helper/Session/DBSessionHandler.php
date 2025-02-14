<?php
namespace Core\Helper\Session;
/**
 * Class DatabaseSessionHandler
 * This class implements the session handling functionality using a database table
 * to store the session data.
 */
class DBSessionHandler implements \SessionHandlerInterface{

    /**
     * @var PDO
     */
    private \PDO $pdo;

    /**
     * @var PDO
     */
    private string $table = 'sessions';

    /**
     * DatabaseSessionHandler constructor.
     * @param PDO $pdo
     */
    public function __construct(\PDO $pdo) {
        $this->pdo = $pdo;

        // Register this class as the session handler
        session_set_save_handler($this, true);
        session_set_cookie_params(48 * 60 * 60);
        return $this;
    }

    /**
     * Open the session
     * @return bool
     */
    public function open(string $path, string $name): bool {
        return true;
    }

    /**
     * Close the session
     * @return bool
     */
    public function close(): bool {
        return true;
    }

    /**
     * Read the session data
     * @param string $id
     * @return string | null
     */
    public function read(string $id): string | false {
        $stmt = $this->pdo->prepare("SELECT data FROM {$this->table} WHERE id = :id");
        $stmt->execute([
            ':id' => $id
        ]);
        $result = $stmt->fetch();
        if ($result) {
            return $result["data"];
        }
        return '';
    }

    /**
     * Write the session data
     * @param string $id
     * @param string $data
     * @return bool
     */
    public function write(string $id, string $data): bool {
        $expires = time() + 60 * 60 * 24;

        $stmt = $this->pdo->prepare("SELECT id FROM {$this->table} WHERE id = :id");
        $stmt->execute([
            ':id' => $id
        ]);
        $result = $stmt->fetch();
        if ($result) {
            // Update
            $stmt = $this->pdo->prepare("UPDATE {$this->table} SET data = :data, expires = :expires WHERE id = :id");
            return $stmt->execute([
                ':id' => $id,
                ':expires' => $expires,
                ':data' => $data
            ]);
        } else {
            // Create new
            $stmt = $this->pdo->prepare("INSERT INTO {$this->table} (id, expires, data) VALUES (:id, :expires, :data)");
            return $stmt->execute([
                ':id' => $id,
                ':expires' => $expires,
                ':data' => $data
            ]);
        }
    }

    /**
     * Destroy the session
     * @param string $id
     * @return bool
     */
    public function destroy(string $id): bool {
        $stmt = $this->pdo->prepare("DELETE FROM {$this->table} WHERE id = :id");
        return $stmt->execute([
                    ':id' => $id
        ]);
    }

    /**
     * Garbage collector
     * @param int $lifetime
     * @return int|false
     */
    public function gc(int $lifetime): int|false {
        $expires = time() - $lifetime;
        $stmt = $this->pdo->prepare("DELETE FROM {$this->table} WHERE expires < :expires");
        return $stmt->execute([
                    ':expires' => $expires
        ]);
    }

}
