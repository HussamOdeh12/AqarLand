import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1F1A16',
          borderRadius: 36,
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            backgroundColor: '#C2491D',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            borderRadius: 20,
            paddingBottom: 14,
          }}
        >
          <div
            style={{
              width: 38,
              height: 48,
              backgroundColor: '#FBF7F1',
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
