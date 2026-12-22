import QRCode from 'qrcode';

const SITE = 'https://manisankarnandiraju.com';

// Scan with a phone, or click on this device: both download the resume.
export default async function CvQr({ file }: { file: string }) {
  const svg = await QRCode.toString(SITE + file, { type: 'svg', margin: 2 });
  return (
    <a className="cv-qr" href={file} download>
      <span dangerouslySetInnerHTML={{ __html: svg }} aria-hidden="true" />
      <small>Scan or tap<br />to download my CV</small>
    </a>
  );
}
