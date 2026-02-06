<?php
// Simple handler for the "Need Care" form

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo 'Method Not Allowed';
    exit;
}

function fc_clean($value) {
    return trim(str_replace(["\r", "\n"], ' ', (string) $value));
}

$care_for = fc_clean($_POST['input_1'] ?? '');
$first_name = fc_clean($_POST['input_10.3'] ?? '');
$last_name = fc_clean($_POST['input_10.6'] ?? '');
$email_raw = $_POST['input_5'] ?? '';
$email = filter_var($email_raw, FILTER_VALIDATE_EMAIL) ? $email_raw : '';
$phone = fc_clean($_POST['input_6'] ?? '');
$consent = isset($_POST['input_7.1']);

$errors = [];
if ($care_for === '' || $care_for === '- please select -') {
    $errors[] = 'care_for';
}
if ($first_name === '') {
    $errors[] = 'first_name';
}
if ($last_name === '') {
    $errors[] = 'last_name';
}
if ($email === '') {
    $errors[] = 'email';
}
if ($phone === '') {
    $errors[] = 'phone';
}
if (!$consent) {
    $errors[] = 'consent';
}

if (!empty($errors)) {
    http_response_code(400);
    echo 'Please complete all required fields.';
    exit;
}

$to = 'info@flexycare.co.za';
$subject = 'Need Care request';

$message = "A new care request was submitted:\n\n";
$message .= "Care for: {$care_for}\n";
$message .= "Name: {$first_name} {$last_name}\n";
$message .= "Email: {$email}\n";
$message .= "Phone: {$phone}\n";

$headers = [];
$headers[] = 'From: Flexy Care <no-reply@flexycare.co.za>';
$headers[] = 'Reply-To: ' . $email;
$headers[] = 'Content-Type: text/plain; charset=UTF-8';

$sent = @mail($to, $subject, $message, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo 'There was a problem sending your request. Please email info@flexycare.co.za.';
    exit;
}

http_response_code(200);
?>
<!DOCTYPE html>
<html lang="en-GB">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Thank You</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
      .card { max-width: 640px; margin: 0 auto; padding: 24px; border: 1px solid #eee; border-radius: 12px; }
      h1 { font-size: 28px; margin: 0 0 12px; }
      p { margin: 0; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>Thank you</h1>
      <p>Your request has been received. We will get back to you shortly.</p>
    </div>
  </body>
</html>
