<?php

namespace App\Controller;

use App\Helper\ImageUtil as ImageUtil;
use App\Helper\InputUtil as InputUtil;
use App\Helper\StringUtil as StringUtil;

class CkeditorController extends \Core\Controller{

    const UPLOAD_FOLDER = 'upload/img/ckeditor/';

    public function index() {
        echo "{url:'return.png'}";
    }

    public function imageUpload() {
        $data = explode(";base64,", InputUtil::post('filedata'));
        if (count($data) > 1) {
            $data = base64_decode($data[1]);
            $str = "";
            if ($data != "" && $data != 'undefined') {
                $unique = uniqid();
                $temp = self::UPLOAD_FOLDER . $unique;
                file_put_contents($temp, $data);

                if (file_exists($temp)) {
                    $imageUtil = new ImageUtil();
                    $image = $imageUtil->getImageInfo($temp);
                    if ($image['type'] != false) {
                        /*
                         * Resize if format in [jpg, png]
                         */
                        if (in_array($image['type'], ['png', 'jpg', 'wbmp'])) {

                            if ($image['width'] >= 1000) {
                                $width = 1000;
                            } else if ($image['width'] >= 800) {
                                $width = 800;
                            } else if ($image['width'] >= 500) {
                                $width = 500;
                            } else if ($image['width'] >= 200) {
                                $width = 200;
                            } else {
                                $width = 'auto';
                            }
                            $imageUtil->resize(
                                    $temp,
                                    $temp, [
                                'width' => $width,
                                'crop' => 'cut',
                                'quality' => 70
                                    ]
                            );
                            unlink($temp);
                            $temp = $temp . "." . $image['type'];
                        }
                        //end of resize

                        $name = strtolower(InputUtil::post('filename'));
                        $name_ar = explode(".", $name);
                        if (count($name_ar) > 1) {
                            $name = str_replace("." . $name_ar[1], "", $name);
                        }
                        $name = StringUtil::urlEncode($name);

                        $save = self::UPLOAD_FOLDER . $name . "_" . $unique . "." . $image['type'];
                        rename($temp, $save);
                        $str .= StringUtil::toHtml($save);
                    } else {
                        unlink($temp);
                    }
                }
            }
            echo $str;
        }
    }

    public function embed_provider() {
        echo 1;
    }

}
