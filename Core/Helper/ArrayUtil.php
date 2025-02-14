<?php

namespace Core\Helper;

class ArrayUtil {
    /**
     * Convert nested array to single level array
     * @param array $nestedArray
     * @param string $nestKey
     * @return array single array level after flatten
     */
    public static function flatten(array|object $nestedArray, string $nestKey): array {
        $childs = [];
        if (is_object($nestedArray)){
            $childs = $nestedArray->{$nestKey};

        } else {
            $childs = $nestedArray[$nestKey];
            unset($nestedArray[$nestKey]);
        }

        $singleArray = [$nestedArray];
        if (!empty($childs)) {
            foreach ($childs as $child) {
                foreach (self::flatten($child, $nestKey) as $subItem) {
                    $singleArray[] = $subItem;
                }
            }
        }
        return $singleArray;
    }

    /**
     * Get value of an array
     * @param array $array single array or key-value pair array
     * @param array|int|string $key key of array, int/string if $array is single, array if $array is key-value pair
     * @return mixed|null null if not find the item with this key, otherwise, return value with this key
     */
    public static function getValue(array $array, array|int|string $key) {
        if (is_string($key) || is_int($key)) {
            if (isset($array[$key])) {
                return $array[$key];
            }
        }
        if (is_array($key) && count($key) > 0) {
            foreach ($key as $keyItem) {
                if (!isset($array[$keyItem])) {
                    return null;
                }
                $array = $array[$keyItem];
            }
            return $array;
        }
        return null;
    }

    public static function setValue(array &$array, array|int|string $key, $value): bool {
        if (is_string($key) || is_int($key)) {
            $array[$key] = $value;
            return true;
        }
        if (is_array($key) && count($key) > 0) {
            $popKey = array_pop($key);
            $lastValue = self::getValue($array, $key);
            if (!isset($lastValue)) {
                return false;
            }
            foreach ($key as $k) {
                $array = &$array[$k];
            }
            $array[$popKey] = $value;
        }
        return true;
    }

}
