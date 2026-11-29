/** Ilustrasi abstrak kartu proyek (.art s1..s4). Ganti dengan gambar/video asli nanti. */
export default function ProjectVisual({ index }: { index: number }) {
  return (
    <div className={`art s${(index % 4) + 1}`}>
      <i />
      <i />
      <i />
      <u />
    </div>
  );
}
