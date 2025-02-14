<?php

namespace Core\Helper;

/**
 * Validation 
 *
 * Simple class for validation
 */
class Validation {

    // patterns to check
    const PATTERN_URI = '/^[A-Za-z0-9-\/_?&=]+$/';
    const PATTERN_ALPHA = '/^[\p{L}]+$/u';
    const PATTERN_WORDS = '/^[\p{L}\s]+$/u';
    const PATTERN_ALPHANUM = '^/[\p{L}0-9]+$/u';
    const PATTERN_TEL = '/^[0-9\+\s\.\(\)\-]+$/';
    const PATTERN_TEXT = '/^[\p{L}0-9\s-.,;:!"%&()?+\'°#\/@]+$/u';
    const PATTERN_FILE = '/^[\p{L}\s0-9-_!%&()=\[\]#@,.;+]+\.[A-Za-z0-9]{2,4}$/u';
    const PATTERN_FOLDER = '/^[\p{L}\s0-9-_!%&()=\[\]#@,.;+]+$/u';
    const PATTERN_ADDRESS = '/^[\p{L}0-9\s.,()°-]+$/u';
    const PATTERN_DATE_DMY = '/^[0-9]{1,2}\-[0-9]{1,2}\-[0-9]{4}$/';
    const PATTERN_DATE_YMD = '/^[0-9]{4}\-[0-9]{1,2}\-[0-9]{1,2}$/';

    /**
     * error list of checking item
     * @var array
     */
    private array $errors = [];

    /**
     * key of checking item
     * @var string
     */
    private string $key = '';

    /**
     * name of checking item
     * @var string
     */
    private string $name = '';

    /**
     * value of checking item
     * @var mixed
     */
    private $value;

    /**
     * Init the object of class validation
     * @return \Core\Helper\Validation
     */
    public function __construct() {
        return $this;
    }

    /**
     * Add item to checking on it
     * 
     * @param string $key key of item, ex: 'phone'
     * @param mixed $value value of item, ex: '0967123456'
     * @return \Core\Helper\Validation
     */
    public function add(string $key, string $name, $value): \Core\Helper\Validation {

        $this->key = $key;
        $this->errors[$this->key] = [];
        $this->name = $name;
        $this->value = $value;
        return $this;
    }

    /**
     * Check if the value is have or not
     * @return \Core\Helper\Validation
     */
    public function checkRequired(): \Core\Helper\Validation {

        if ($this->isNull()) {
            $this->errors[$this->key][] = $this->name . ' không được để trống!';
        }
        return $this;
    }

    /**
     * Set the pattern to check
     * @param string $pattern
     * @return \Core\Helper\Validation
     */
    public function checkPattern(string $pattern): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if (!preg_match($pattern, $this->value)) {
            $this->errors[$this->key][] = $this->name . ' không hợp lệ!';
        }
        return $this;
    }

    /**
     * Check min value in case number / character
     * @param int $length
     * @return \Core\Helper\Validation
     */
    public function checkMin(int $length): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if (is_string($this->value)) {

            if (mb_strlen($this->value) < $length) {
                $this->errors[$this->key][] = $this->name . ' phải ít nhất ' . $length . ' ký tự!';
            }
        } else {

            if ($this->value < $length) {
                $this->errors[$this->key][] = $this->name . ' phải bằng hoặc lớn hơn ' . $length . '!';
            }
        }
        return $this;
    }

    /**
     * Check max value in case number / character
     * @param int $length
     * @return \Core\Helper\Validation
     */
    public function checkMax(int $length): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if (is_string($this->value)) {

            if (mb_strlen($this->value) > $length) {
                $this->errors[$this->key][] = $this->name . ' chỉ được tối đa ' . $length . ' ký tự!';
            }
        } else {

            if ($this->value > $length) {
                $this->errors[$this->key][] = $this->name . ' phải bằng hoặc ít hơn ' . $length . '!';
            }
        }
        return $this;
    }

    /**
     * Check if the value is the same with given value
     * @param mixed $value
     * @return \Core\Helper\Validation
     */
    public function checkEqual(mixed $value): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if ($this->value !== $value) {
            $this->errors[$this->key][] = $this->name . ' phải tương đương với giá trị cho trước!';
        }
        return $this;
    }

    /**
     * Check if the value is in given list
     * @param array $list
     * @return \Core\Helper\Validation
     */
    public function checkList(array $list): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if (!in_array($this->value, $list, true)) {
            $this->errors[$this->key][] = $this->name . ' không bao gồm trong danh sách cho phép!';
        }
        return $this;
    }

    /**
     * Check if value is int or not
     * @return \Core\Helper\Validation
     */
    public function checkInt(): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if (filter_var($this->value, FILTER_VALIDATE_INT) === false) {
            $this->errors[$this->key][] = $this->name . ' phải thuộc kiểu số nguyên!';
        }
        return $this;
    }

    /**
     * Check if value is float or not
     * @return \Core\Helper\Validation
     */
    public function checkFloat(): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if (filter_var($this->value, FILTER_VALIDATE_FLOAT) === false) {
            $this->errors[$this->key][] = $this->name . ' phải thuộc kiểu thập phân!';
        }
        return $this;
    }

    /**
     * Check if value is url or not
     * @return \Core\Helper\Validation
     */
    public function checkUrl(): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if (filter_var($this->value, FILTER_VALIDATE_URL) === false) {
            $this->errors[$this->key][] = $this->name . ' không tồn tại!';
        }
        return $this;
    }

    /**
     * Check if value is boolean or not
     * @return \Core\Helper\Validation
     */
    public function checkBool(): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if ($this->value !== false && $this->value !== true) {
            $this->errors[$this->key][] = $this->name . ' phải thuộc kiểu boolean!';
        }
        return $this;
    }

    /**
     * Check if value is email or not
     * @return \Core\Helper\Validation
     */
    public function checkEmail(): \Core\Helper\Validation {
        if ($this->isNull()) {
            return $this;
        }
        if (filter_var($this->value, FILTER_VALIDATE_EMAIL) === false) {
            $this->errors[$this->key][] = $this->name . ' không hợp lệ!';
        }
        return $this;
    }

    /**
     * summay result of checking process
     * @return bool  
     * - true: if success
     * - false: if not success
     */
    public function isSuccess(): bool {
        if (!empty($this->errors)) {
            foreach ($this->errors as $errors) {
                if (!empty($errors)) {
                    return false;
                }
            }
        }
        return true;
    }

    /**
     * Get all error of checking
     * @return array list of error
     */
    public function getErrors(): array {
        if (!empty($this->errors)) {
            foreach ($this->errors as $key => $errors) {
                if (empty($errors)) {
                    unset($this->errors[$key]);
                }
            }
        }
        return $this->errors;
    }

    private function isNull(): bool {
        if ($this->value === '' || $this->value === null) {
            return true;
        }
        return false;
    }

}
