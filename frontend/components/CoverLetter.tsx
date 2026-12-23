'use client';

import { FormEvent, useState } from 'react';
import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import Icon from '@/components/Icon';

// Makes a copy of the Word template with the visitor's job title and company filled in.
// It all happens in the browser: nothing typed here is sent anywhere.
const TEMPLATE = '/cover-letter-template.docx';
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default function CoverLetter() {
  const [failed, setFailed] = useState(false);

  async function download(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const position = String(data.get('position')).trim();
    const company = String(data.get('company')).trim();
    setFailed(false);
    try {
      const res = await fetch(TEMPLATE);
      if (!res.ok) throw new Error(res.statusText);
      const files = unzipSync(new Uint8Array(await res.arrayBuffer()));
      const today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase();
      // Replacement functions, so that a "$" typed by the visitor is kept as it is
      const xml = strFromU8(files['word/document.xml'])
        .replace(/\[Job Title\]/g, () => escape(position))
        .replace(/\[Company Name\]/g, () => escape(company))
        .replace('DECEMBER 14, 2026', today);
      files['word/document.xml'] = strToU8(xml);
      const url = URL.createObjectURL(new Blob([zipSync(files) as BlobPart], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `Mani-Sankar-Nandiraju-Cover-Letter-${company.replace(/[^\p{L}\p{N}]+/gu, '-')}.docx`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setFailed(true);
    }
  }

  return (
    <form onSubmit={download}>
      <label>Position<input name="position" required maxLength={80} pattern=".*\S.*" placeholder="Full Stack Developer" /></label>
      <label>Organisation name<input name="company" required maxLength={80} pattern=".*\S.*" autoComplete="off" /></label>
      <button className="btn solid full" type="submit">Download cover letter <Icon name="download" /></button>
      {failed && <p className="muted full" role="alert">The cover letter could not be made. Please try again.</p>}
    </form>
  );
}
