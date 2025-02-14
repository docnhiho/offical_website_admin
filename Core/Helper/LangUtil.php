<?php
namespace Core\Helper;

abstract class LangUtil {
    /**
     * @var string $lang Language default for all translation
     */
    public static string $lang = '';

    private static array $preload = [];

    private static self $instance;

    /**
     * Get the translate text by key
     *
     * @param string $key key to get the text translate, in format: <module>.<item>, ex: common.login, user.login_to_account.
     * @return string The translation result, if undefined, the key will be as the translation result.
     */
    public static function trans(string $key): string{
        $keyParts = explode('.', $key, 2);
        if (count($keyParts) < 2){
            return $key;
        }
        $module = $keyParts[0];
        $item = $keyParts[1];

        $instance = self::getInstance();
        $transData = $instance->getTransData($module);

        // Get the translation result
        if (!isset($transData[$item])){
            return $key;
        }
        return $transData[$item];
    }

    public static function getInstance(): static{
        if (!isset(self::$instance)){
            self::$instance = new static();
        }
        return self::$instance;
    }

    /**
     * Get the translate data for modules, with current language set in the langutil
     * @param array $modules list of module no get data, ex: ['common', 'user']
     * @return array The translate data
     */
    public function getTransDatas(array $modules): array{
        $result = [];
        foreach ($modules as $module){
            $result[$module] = self::$instance->getTransData($module);
        }
        return $result;
    }

    private function getTransData(string $module): array{
        // Get the file to trans
        $lang = strtolower(self::$lang);

        $filePath = self::$instance::getLangFolder() . '/' . $lang . '/' . $module . '.json';

        // Get the data translate based on the filePath if not existed before
        if (!isset(self::$preload[$filePath])){
            if (!file_exists($filePath)){
                return [];
            }
            self::$preload[$filePath] = json_decode(file_get_contents($filePath), true);
        }

        return self::$preload[$filePath];
    }

    protected abstract static function getLangFolder(): string;
}