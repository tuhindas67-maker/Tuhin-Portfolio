interface EmptyArchiveNoticeProps {
  label?: string;
  message: string;
  guidance?: string;
}

export function EmptyArchiveNotice({ label, message, guidance }: EmptyArchiveNoticeProps) {
  return (
    <div className="border-y border-rule py-12 md:py-14">
      {label && <p className="mb-2.5 font-mono text-[11px] text-muted">{label}</p>}
      <p className="max-w-xl font-reading text-2xl italic leading-snug text-fg-soft">
        {message}
      </p>
      {guidance && (
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted">{guidance}</p>
      )}
    </div>
  );
}
