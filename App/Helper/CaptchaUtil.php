<?php

namespace App\Helper;

class CaptchaUtil {

    const FONT = __DIR__ . '/Captcha/notica.ttf';
    const TEMP_IMAGE_FILE = __DIR__ . '/Captcha/temp.png';
    public $code = "";
    public $image = "";

    public function __construct() {
        $this->code = rand(0, 9) . "" . rand(0, 9) . "" . rand(0, 9) . "" . rand(0, 9);
        $image = imagecreatetruecolor(100, 30);
        $color_bg = imagecolorallocate($image, 127, 127, 127);
        imagefill($image, 0, 0, $color_bg);
        $color_text = imagecolorallocate($image, 0, 0, 0);
        imagettftext($image, 20, 0, rand(3, 30), 25, $color_text, self::FONT, $this->code);
        imagepng($image, self::TEMP_IMAGE_FILE, 0);
        imagedestroy($image);
        $this->image = "data:image/png;base64," . base64_encode(file_get_contents(self::TEMP_IMAGE_FILE));
        unlink(self::TEMP_IMAGE_FILE);
        return $this;
    }

}
