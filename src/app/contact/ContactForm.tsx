"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";

type FormState = {
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
  privacy: boolean;
  website: string;
};

/** 写真・PDFは合わせて3つまで。送信サイズ（Vercelの上限 約4.5MB）に収まるよう、写真はブラウザ側で縮小してから送る */
const MAX_PHOTOS = 3;
const MAX_PHOTO_EDGE = 1600;
const MAX_TOTAL_PHOTO_BYTES = 4 * 1024 * 1024;

const isPdf = (file: File) =>
  file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

async function shrinkPhoto(file: File, index: number): Promise<File> {
  if (isPdf(file)) {
    return file.type === "application/pdf"
      ? file
      : new File([file], file.name, { type: "application/pdf" });
  }
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_PHOTO_EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.82),
    );
    if (!blob) return file;
    return new File([blob], `photo-${index + 1}.jpg`, { type: "image/jpeg" });
  } catch {
    // 縮小できない形式（一部のHEICなど）はそのまま送る
    return file;
  }
}

const initialState: FormState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  message: "",
  privacy: false,
  website: "",
};

export function ContactForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [isPreparingPhotos, setIsPreparingPhotos] = useState(false);
  const lastSubmitAt = useRef(0);

  const onPhotoChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (selected.length === 0) return;

    setPhotoError("");
    const room = MAX_PHOTOS - photos.length;
    if (selected.length > room) {
      setPhotoError(`写真・PDFは合わせて${MAX_PHOTOS}つまで添付できます。`);
    }
    const allowed = selected
      .slice(0, Math.max(room, 0))
      .filter((file) => file.type.startsWith("image/") || isPdf(file));
    if (allowed.length < Math.min(selected.length, Math.max(room, 0))) {
      setPhotoError("添付できるのは写真（画像）とPDFだけです。");
    }
    const images = allowed;
    if (images.length === 0) return;

    setIsPreparingPhotos(true);
    const shrunk = await Promise.all(
      images.map((file, i) => shrinkPhoto(file, photos.length + i)),
    );
    setIsPreparingPhotos(false);

    const next = [...photos, ...shrunk];
    const total = next.reduce((sum, file) => sum + file.size, 0);
    if (total > MAX_TOTAL_PHOTO_BYTES) {
      setPhotoError("ファイルのサイズが大きすぎます（合計4MBまで）。数を減らすか、別のファイルをお選びください。");
      return;
    }
    setPhotos(next);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    setPhotoError("");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const now = Date.now();
    if (now - lastSubmitAt.current < 3000) {
      setResult({ ok: false, message: "連続送信を防止しています。少し待ってから再度お試しください。" });
      return;
    }
    lastSubmitAt.current = now;

    setIsSubmitting(true);
    setResult(null);

    try {
      const body = new FormData();
      for (const [key, value] of Object.entries(form)) {
        body.append(key, String(value));
      }
      photos.forEach((photo) => body.append("photos", photo, photo.name));

      const response = await fetch("/api/contact", {
        method: "POST",
        body,
      });
      const data = (await response.json()) as { message: string };

      if (!response.ok) {
        setResult({
          ok: false,
          message: data.message ?? "送信に失敗しました。お急ぎの場合はお電話ください。",
        });
        return;
      }

      router.push("/contact/thanks");
    } catch {
      setResult({
        ok: false,
        message: "通信エラーが発生しました。お急ぎの場合は 077-579-3507 までお電話ください。",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.honeypot} aria-hidden="true">
        <label>
          ウェブサイト
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
          />
        </label>
      </div>

      <label>
        お名前<span aria-hidden="true"> *</span>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          autoComplete="name"
        />
      </label>

      <label>
        住所
        <input
          type="text"
          value={form.company}
          onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
          autoComplete="street-address"
        />
      </label>

      <label>
        電話番号<span aria-hidden="true"> *</span>
        <input
          type="tel"
          required
          value={form.phone}
          onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
          autoComplete="tel"
        />
      </label>

      <label>
        メールアドレス<span aria-hidden="true"> *</span>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          autoComplete="email"
        />
      </label>

      <label>
        お問い合わせ内容<span aria-hidden="true"> *</span>
        <textarea
          required
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          rows={7}
          placeholder="ご相談内容・ご希望日時などをご記入ください。"
        />
      </label>

      <div className={styles.photoField}>
        <span className={styles.photoLabel}>写真・PDF（任意・3つまで）</span>
        <label className={styles.photoPick}>
          <input
            type="file"
            accept="image/*,application/pdf,.pdf"
            multiple
            className={styles.photoInput}
            onChange={onPhotoChange}
            disabled={photos.length >= MAX_PHOTOS || isPreparingPhotos}
          />
          <span className={styles.photoButton} aria-hidden="true">
            ＋ ファイルを選ぶ
          </span>
          <span className={styles.photoCount}>
            {photos.length > 0 ? `${photos.length}つ選択中` : "選択されていません"}
          </span>
        </label>
        <p className={styles.photoHint}>
          水漏れの箇所や設備の様子がわかる写真、図面・資料のPDFがあれば、お見積りの参考になります。
        </p>
        {isPreparingPhotos ? <p className={styles.photoHint}>ファイルを準備しています...</p> : null}
        {photos.length > 0 ? (
          <ul className={styles.photoList}>
            {photos.map((photo, index) => (
              <li key={`${photo.name}-${index}`}>
                <span>
                  {isPdf(photo) ? `PDF：${photo.name}` : `写真${index + 1}`}（
                  {Math.max(1, Math.round(photo.size / 1024))}KB）
                </span>
                <button type="button" className={styles.photoRemove} onClick={() => removePhoto(index)}>
                  削除
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {photoError ? (
          <p className={styles.errorMessage} role="status">
            {photoError}
          </p>
        ) : null}
      </div>

      <label className={styles.privacy}>
        <input
          type="checkbox"
          required
          checked={form.privacy}
          onChange={(e) => setForm((prev) => ({ ...prev, privacy: e.target.checked }))}
        />
        <span>
          <Link href="/privacy">個人情報の取扱い</Link>
          に同意する
        </span>
      </label>

      <button type="submit" disabled={isSubmitting || isPreparingPhotos}>
        {isSubmitting ? "送信しています..." : "お問い合わせを送信"}
      </button>

      {result ? (
        <p className={result.ok ? styles.okMessage : styles.errorMessage} role="status">
          {result.message}
        </p>
      ) : null}
    </form>
  );
}
