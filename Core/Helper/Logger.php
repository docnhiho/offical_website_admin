<?php

namespace Core\Helper;

use Core\Helper\Logger\LogLevel;

abstract class Logger {
    private       $logFileHandle = false;

    private string $logFilePath = '';
    private array $levels = [];

    public function __construct(string $logFilePath = __DIR__ . '/logs/app.log', array $levels = [LogLevel::DEBUG]) {
        $this->logFilePath = $logFilePath;
        $this->levels = $levels;
    }

    public function __destruct() {
        // Close the log file handle when the logger is no longer needed
        if ($this->logFileHandle !== false){
            fclose($this->logFileHandle);
        }
    }

    /**
     * System is unusable.
     *
     * @param string|\Stringable $message
     * @param array $context
     *
     * @return void
     */
    public function emergency(string|\Stringable $message, array $context = []): void {
        $this->log(LogLevel::EMERGENCY, $message, $context);
    }

    /**
     * Action must be taken immediately.
     *
     * Example: Entire website down, database unavailable, etc. This should
     * trigger the SMS alerts and wake you up.
     *
     * @param string|\Stringable $message
     * @param array $context
     *
     * @return void
     */
    public function alert(string|\Stringable $message, array $context = []): void {
        $this->log(LogLevel::ALERT, $message, $context);
    }

    /**
     * Critical conditions.
     *
     * Example: Application component unavailable, unexpected exception.
     *
     * @param string|\Stringable $message
     * @param array $context
     *
     * @return void
     */
    public function critical(string|\Stringable $message, array $context = []): void {
        $this->log(LogLevel::CRITICAL, $message, $context);
    }

    /**
     * Runtime errors that do not require immediate action but should typically
     * be logged and monitored.
     *
     * @param string|\Stringable $message
     * @param array $context
     *
     * @return void
     */
    public function error(string|\Stringable $message, array $context = []): void {
        $this->log(LogLevel::ERROR, $message, $context);
    }

    /**
     * Exceptional occurrences that are not errors.
     *
     * Example: Use of deprecated APIs, poor use of an API, undesirable things
     * that are not necessarily wrong.
     *
     * @param string|\Stringable $message
     * @param array $context
     *
     * @return void
     */
    public function warning(string|\Stringable $message, array $context = []): void {
        $this->log(LogLevel::WARNING, $message, $context);
    }

    /**
     * Normal but significant events.
     *
     * @param string|\Stringable $message
     * @param array $context
     *
     * @return void
     */
    public function notice(string|\Stringable $message, array $context = []): void {
        $this->log(LogLevel::NOTICE, $message, $context);
    }

    /**
     * Interesting events.
     *
     * Example: User logs in, SQL logs.
     *
     * @param string|\Stringable $message
     * @param array $context
     *
     * @return void
     */
    public function info(string|\Stringable $message, array $context = []): void {
        $this->log(LogLevel::INFO, $message, $context);
    }

    /**
     * Detailed debug information.
     *
     * @param string|\Stringable $message
     * @param array $context
     *
     * @return void
     */
    public function debug(string|\Stringable $message, array $context = []): void {
        $this->log(LogLevel::DEBUG, $message, $context);
    }

    /**
     * Logs with an arbitrary level.
     *
     * @param mixed $level
     * @param string|\Stringable $message
     * @param array $context
     *
     * @return void
     */
    protected function log($level, string|\Stringable $message, array $context = []): void {
        if (!in_array($level, $this->levels)) {
            return;
        }
        if ($this->logFileHandle === false){
            $this->createLogHandle();
        }
        if ($this->logFileHandle === false){
            return;
        }

        $label = strtoupper($level);
        $trans = [];
        foreach ($context as $key => $item) {
            $trans['{' . $key . '}'] = $item;
        }
        $message = strtr($message, $trans);
        $timestamp = date('Y-m-d H:i:s');
        $logEntry = "[$timestamp] [$label] $message " . PHP_EOL;

        // Write the log entry to the open stream
        fwrite($this->logFileHandle, $logEntry);
    }

    private function createLogHandle(): void {
        $this->logFileHandle = fopen($this->logFilePath, 'a');
        if ($this->logFileHandle === false) {
            throw new \RuntimeException("Failed to open log file: $this->logFilePath");
        }
    }
}

