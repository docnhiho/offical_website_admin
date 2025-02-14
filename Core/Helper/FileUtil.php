<?php
namespace Core\Helper;
abstract class FileUtil{
    /**
     * Delete a file or all file inside a directory
     * @param string $path file or directory
     * @return void
     */
    public static function deleteFiles(string $path = ''){
        $realpath = str_replace(['/', '\\'], DIRECTORY_SEPARATOR, $path);
        if (is_dir($realpath)) {
            $files = glob(rtrim($realpath, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . '*', GLOB_MARK);

            foreach ($files as $file) {
                self::deleteFiles($file);
            }
        } else if (is_file($realpath)) {
            unlink($realpath);
        }
    }
}