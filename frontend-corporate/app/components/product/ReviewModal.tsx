"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Check, ImagePlus, Video, X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  productName: string;
};

const ACCENT = "#4f46e5";

function Progress({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`Step ${step} of 4`}>
      {[1, 2, 3, 4].map((value) => (
        <span
          key={value}
          className="h-1.5 w-11 rounded-full transition-colors"
          style={{ background: value <= step ? ACCENT : "#dcdff5" }}
        />
      ))}
    </div>
  );
}

export default function ReviewModal({ open, onClose, productName }: Props) {
  const [step, setStep] = useState(1);
  const [rating, setRating] = useState(0);
  const [photos, setPhotos] = useState<string[]>([]);
  const [video, setVideo] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [experience, setExperience] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [done, setDone] = useState(false);

  const photoInput = useRef<HTMLInputElement>(null);
  const videoInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const reset = () => {
    setStep(1); setRating(0); setPhotos([]); setVideo(null); setCaption("");
    setExperience(""); setFirstName(""); setLastName(""); setEmail("");
    setAgreed(false); setDone(false);
  };

  const close = () => { reset(); onClose(); };

  const choosePhotos = (files: FileList | null) => {
    if (!files) return;
    setPhotos(Array.from(files).slice(0, 6).map((file) => URL.createObjectURL(file)));
  };

  const chooseVideo = (files: FileList | null) => {
    const file = files?.[0];
    if (file) setVideo(URL.createObjectURL(file));
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-white" role="dialog" aria-modal="true" aria-label="Write a review">
      <div className="relative mx-auto flex min-h-screen max-w-2xl flex-col px-6 py-8 sm:px-10">
        <button
          type="button"
          onClick={close}
          aria-label="Close review"
          className="absolute left-5 top-6 rounded-full p-2 text-[#1f2430] hover:bg-gray-100 sm:left-8"
        >
          <X className="h-6 w-6" />
        </button>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eef2ff]">
              <Check className="h-8 w-8" style={{ color: ACCENT }} />
            </span>
            <h2 className="mt-6 text-3xl font-bold text-[#1f2430]">Thank you!</h2>
            <p className="mt-2 max-w-sm text-sm text-[#6b7280]">
              Your review of {productName} has been recorded. It will appear once our team approves it.
            </p>
            <button type="button" onClick={close} className="mt-8 rounded-xl px-8 py-3 text-sm font-semibold text-white" style={{ background: ACCENT }}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-1 flex-col pt-24">
              {step === 1 ? (
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-[#1f2430] sm:text-2xl">How would you rate this item?</h2>
                  <div className="mt-10 flex justify-center gap-3 sm:gap-5">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        aria-label={`${value} star${value > 1 ? "s" : ""}`}
                        onClick={() => { setRating(value); setStep(2); }}
                        className="transition-transform hover:scale-110"
                      >
                        <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-16 sm:w-16" fill={value <= rating ? ACCENT : "none"} stroke={ACCENT} strokeWidth="1.6">
                          <path d="m12 2.8 2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.27l-5.7 3.07 1.09-6.35-4.61-4.49 6.37-.93L12 2.8Z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                  <div className="mx-auto mt-2 flex max-w-xs justify-between text-xs font-medium text-[#1f2430]">
                    <span>Dislike it</span>
                    <span>Love it!</span>
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="mx-auto w-full max-w-lg">
                  <h2 className="text-center text-3xl font-bold text-[#1f2430]">Show it off</h2>
                  <p className="mt-1 text-center text-sm text-[#6b7280]">We&apos;d love to see it in action!</p>

                  <div className="mt-10 space-y-4">
                    <div className="rounded-2xl border border-[#d8dbe4] p-5 text-center">
                      <p className="font-semibold text-[#1f2430]">Get 10% off your next purchase</p>
                      <button
                        type="button"
                        onClick={() => photoInput.current?.click()}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white"
                        style={{ background: ACCENT }}
                      >
                        <ImagePlus className="h-4 w-4" /> Add photos
                      </button>
                      <input ref={photoInput} type="file" accept="image/*" multiple hidden onChange={(e) => choosePhotos(e.target.files)} />
                      {photos.length > 0 ? (
                        <div className="mt-3 flex flex-wrap justify-center gap-2">
                          {photos.map((src, index) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img key={index} src={src} alt={`Review photo ${index + 1}`} className="h-16 w-16 rounded-lg object-cover" />
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div className="rounded-2xl border border-[#d8dbe4] p-5 text-center">
                      <p className="font-semibold text-[#1f2430]">Get 10% off your next purchase</p>
                      <button
                        type="button"
                        onClick={() => videoInput.current?.click()}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white"
                        style={{ background: ACCENT }}
                      >
                        <Video className="h-4 w-4" /> Add video
                      </button>
                      <input ref={videoInput} type="file" accept="video/*" hidden onChange={(e) => chooseVideo(e.target.files)} />
                      {video ? <video src={video} controls className="mx-auto mt-3 h-28 rounded-lg" /> : null}

                      {/* Optional text section just beneath the record/video option. */}
                      <div className="mt-4 text-left">
                        <label htmlFor="media-caption" className="text-xs font-medium text-[#6b7280]">
                          Add a caption <span className="font-normal">(optional)</span>
                        </label>
                        <input
                          id="media-caption"
                          value={caption}
                          onChange={(e) => setCaption(e.target.value)}
                          placeholder="e.g. Our team at the annual meet"
                          className="mt-2 w-full rounded-xl border border-[#d8dbe4] px-4 py-2.5 text-sm text-[#1f2430] outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="mx-auto w-full max-w-xl pt-16">
                  <h2 className="text-center text-3xl font-bold text-[#1f2430]">Tell us more!</h2>
                  <textarea
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Share your experience"
                    rows={8}
                    className="mt-10 w-full resize-none rounded-xl border border-[#c8ccd6] px-5 py-4 text-sm text-[#1f2430] outline-none focus:border-[#4f46e5]"
                  />
                </div>
              ) : null}

              {step === 4 ? (
                <div className="mx-auto w-full max-w-xl pt-12">
                  <h2 className="text-center text-3xl font-bold text-[#1f2430]">About you</h2>
                  <div className="mt-10 grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm font-semibold text-[#1f2430]">First name <span className="text-red-500">*</span></span>
                      <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="mt-2 w-full rounded-xl border border-[#c8ccd6] px-4 py-3 text-sm outline-none focus:border-[#4f46e5]" />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-[#1f2430]">Last name</span>
                      <input value={lastName} onChange={(e) => setLastName(e.target.value)} className="mt-2 w-full rounded-xl border border-[#c8ccd6] px-4 py-3 text-sm outline-none focus:border-[#4f46e5]" />
                    </label>
                  </div>
                  <label className="mt-5 block">
                    <span className="text-sm font-semibold text-[#1f2430]">Email <span className="text-red-500">*</span></span>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-[#c8ccd6] px-4 py-3 text-sm outline-none focus:border-[#4f46e5]" />
                  </label>
                  <label className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-[#6b7280]">
                    <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4" />
                    <span>By submitting, I acknowledge the <u>Terms of Service</u> and <u>Privacy Policy</u> and that my review will be publicly posted and shared online.</span>
                  </label>
                </div>
              ) : null}
            </div>

            <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#eef0f5] pt-5">
              {step > 1 ? (
                <button type="button" onClick={() => setStep((s) => s - 1)} className="flex items-center gap-2 text-sm font-semibold text-[#1f2430]">
                  ← Back
                </button>
              ) : (
                <span className="flex items-center gap-2 text-xs text-[#9aa0ad]"><Camera className="h-4 w-4" /> Your feedback helps other teams</span>
              )}

              <Progress step={step} />

              {step === 2 ? (
                <div className="flex items-center gap-4">
                  <button type="button" onClick={() => setStep(3)} className="text-sm font-semibold text-[#6b7280]">Skip</button>
                  <button type="button" onClick={() => setStep(3)} className="rounded-xl px-6 py-3 text-sm font-semibold text-white" style={{ background: ACCENT }}>Next</button>
                </div>
              ) : step === 3 ? (
                <button
                  type="button"
                  disabled={!experience.trim()}
                  onClick={() => setStep(4)}
                  className="rounded-xl px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  style={{ background: ACCENT }}
                >
                  Next
                </button>
              ) : step === 4 ? (
                <button
                  type="button"
                  disabled={!firstName.trim() || !email.includes("@") || !agreed}
                  onClick={() => setDone(true)}
                  className="rounded-xl px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  style={{ background: ACCENT }}
                >
                  Done
                </button>
              ) : (
                <span className="w-20" />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
