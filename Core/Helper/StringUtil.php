<?php

namespace Core\Helper;

class StringUtil {

    /**
     * Encode the string to the url format that can be user frienly to display on the url of browser
     * 
     * @param string $str input string need to encode
     * @return string encoded url format
     */
    public static function urlEncode(?string $str): string {
        if (!isset($str)){
            return '';
        }
        $str = strtolower(str_replace(" ", "-", self::removeVI(html_entity_decode($str))));
        $str2 = "";
        $allow = explode(",", "-,z,x,c,v,b,n,m,a,s,d,f,g,h,j,k,l,q,w,e,r,t,y,u,i,o,p,0,9,8,7,6,5,4,3,2,1,_");
        for ($i = 0; $i < strlen($str); $i++) {
            $char = substr($str, $i, 1);
            if (in_array($char, $allow)) {
                $str2 .= $char;
            }
        }
        $str2 = preg_replace('/--+/', "-", $str2);
        return trim($str2, "-");
    }

    /**
     * Brief the long text to shorter text
     * 
     * @param string $textIn text to breif
     * @param int $n specific number of length for output
     * @return string If the text input has length more than specific number, return brief text with specific number of length. Otherwise, return original input text.
     */
    public static function quocta(string $textIn, int $n) {
        if ($n >= strlen($textIn)) {
            $textOut = $textIn;
        } else {
            $textOut = substr($textIn, 0, $n);
            $textOut = explode(" ", $textOut);
            $textOut[count($textOut) - 1] = "";
            $textOut = implode(" ", $textOut) . " ...";
        }
        return $textOut;
    }

    /**
     * Replace the Vietnamese characters with relate latin character
     * @param type $str input string that may be cantain Vietnamese characters
     * @return string output string after replace Vietnamese characters
     */
    public static function removeVI($str): string {
        $unicode = array(
            'a' => 'á|à|ả|ã|ạ|ă|ắ|ặ|ằ|ẳ|ẵ|â|ấ|ầ|ẩ|ẫ|ậ|ä|å|æ',
            'c' => 'ç',
            'd' => 'đ|ð',
            'e' => 'é|è|ẻ|ẽ|ẹ|ê|ế|ề|ể|ễ|ệ|ë',
            'i' => 'í|ì|ỉ|ĩ|ị|î|ï',
            'n' => 'ñ',
            'o' => 'ó|ò|ỏ|õ|ọ|ô|ố|ồ|ổ|ỗ|ộ|ơ|ớ|ờ|ở|ỡ|ợ|ö',
            'p' => 'þ',
            'u' => 'ú|ù|ủ|ũ|ụ|ư|ứ|ừ|ử|ữ|ự|û|ü',
            'y' => 'ý|ỳ|ỷ|ỹ|ỵ|ÿ',
            'A' => 'Á|À|Ả|Ã|Ạ|Ă|Ắ|Ặ|Ằ|Ẳ|Ẵ|Â|Ấ|Ầ|Ẩ|Ẫ|Ậ|Ä|Å|Æ',
            'B' => 'ß',
            'C' => 'Ç',
            'D' => 'Đ',
            'E' => 'É|È|Ẻ|Ẽ|Ẹ|Ê|Ế|Ề|Ể|Ễ|Ệ|Ë',
            'I' => 'Í|Ì|Ỉ|Ĩ|Ị|Î|Ï',
            'N' => 'Ñ',
            'O' => 'Ó|Ò|Ỏ|Õ|Ọ|Ô|Ố|Ồ|Ổ|Ỗ|Ộ|Ơ|Ớ|Ờ|Ở|Ỡ|Ợ|Ö',
            'P' => 'Þ',
            'U' => 'Ú|Ù|Ủ|Ũ|Ụ|Ư|Ứ|Ừ|Ử|Ữ|Ự|Û|Ü',
            'Y' => 'Ý|Ỳ|Ỷ|Ỹ|Ỵ');
        foreach ($unicode as $nonUnicode => $uni) {
            $str = preg_replace("/($uni)/i", $nonUnicode, $str);
        }
        return $str;
    }

    public static function toHtml(string $str): string{
        // Double encode have to set as true, if change, let to considering
        $str = \htmlspecialchars($str, ENT_HTML5 | ENT_QUOTES, 'utf-8', true);
        return $str;
    }

    public static function formatMoney($number, $decimal = 0): string{
        return number_format($number, $decimal, ',', '.');
    }

    public static function formatNumber($number, $decimal = 0): string{
        return number_format($number, $decimal, ',', '.');
    }

}
