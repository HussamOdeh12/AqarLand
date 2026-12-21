import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          backgroundColor: '#C2491D',
          borderRadius: 6,
          padding: 6,
        }}
      >
        <div
          style={{
            width: 12,
            height: 16,
            backgroundColor: '#FBF7F1',
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
