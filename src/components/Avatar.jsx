import avatarSrc from '../assets/Parship.png';

export function Avatar() {
  return (
    <div className="avatar-frame tip" data-tip="hi">
      <div className="avatar">
        <img src={avatarSrc} alt="" width={80} height={80} decoding="async" />
      </div>
    </div>
  );
}
