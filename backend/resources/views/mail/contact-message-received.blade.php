<!doctype html>
<html lang="id">
  <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
    <h2 style="margin-bottom: 16px;">Pesan Kontak Baru</h2>
    <p><strong>Nama:</strong> {{ $contactMessage->name }}</p>
    <p><strong>Email:</strong> {{ $contactMessage->email }}</p>
    <p><strong>Subjek:</strong> {{ $contactMessage->subject }}</p>
    <p><strong>Pesan:</strong></p>
    <p style="white-space: pre-wrap;">{{ $contactMessage->message }}</p>
  </body>
</html>
