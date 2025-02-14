<?php

namespace App\Config;

use PHPMailer\PHPMailer\PHPMailer;

class Mail extends \Core\Config\Mail {
    public static function getInfoAccount(): PHPMailer{
        $mail = new PHPMailer(true);
        $mail->isSMTP(); //Send using SMTP
        $mail->Host = 'smtp.gmail.com'; //Set the SMTP server to send through
        $mail->SMTPAuth = true; //Enable SMTP authentication
        $mail->Username = 'elp.cs.lv@gmail.com'; //SMTP username
        $mail->Password = 'flhixeshltsasrnw'; //SMTP password
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; //Enable implicit TLS encryption
        $mail->Port = 587;
        $mail->Mailer = 'smtp';
        $mail->CharSet = 'UTF-8';

        $mail->setFrom('elp.cs.lv@gmail.com', 'LightVision');
        $mail->addReplyTo('elp.cs.lv@gmail.com', 'LightVision');
        return $mail;
    }
}