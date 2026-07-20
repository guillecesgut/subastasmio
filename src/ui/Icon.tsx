import React from 'react';
import Svg, { Path, Circle, Rect, Polyline, Polygon, Line } from 'react-native-svg';

export interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const base = (size = 20) => ({ width: size, height: size, viewBox: '0 0 24 24' });

export function BackIcon({ size = 16, color = '#16231d' }: IconProps) {
  return (
    <Svg width={size * 0.56} height={size} viewBox="0 0 9 16">
      <Path d="M8 1L1 8l7 7" stroke={color} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ChevronRightIcon({ size = 15, color = '#b7c3bc' }: IconProps) {
  return (
    <Svg width={size * 0.6} height={size} viewBox="0 0 9 15">
      <Path d="M1 1l7 6.5L1 14" stroke={color} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function SearchIcon({ size = 17, color = '#9aa8a1' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20">
      <Circle cx={9} cy={9} r={7} stroke={color} strokeWidth={2} fill="none" />
      <Path d="M14 14l4 4" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function CameraIcon({ size = 19, color = '#9aa8a1' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={6} width={18} height={14} rx={3} stroke={color} strokeWidth={2} />
      <Circle cx={12} cy={13} r={3.2} stroke={color} strokeWidth={2} />
      <Path d="M8 6l1.5-2h5L16 6" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </Svg>
  );
}

export function CartIcon({ size = 26, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M5 7h14l-1.2 11H6.2L5 7z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M9 7a3 3 0 016 0" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function StoreIcon({ size = 26, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M4 8h16l-1 10H5L4 8z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M4 8l2-4h12l2 4M9 12v3m6-3v3" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function EyeIcon({ size = 12, color = '#fff' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke={color} strokeWidth={2} />
      <Circle cx={12} cy={12} r={2.6} fill={color} />
    </Svg>
  );
}

export function HeartIcon({ size = 20, color = '#fff', filled = false }: IconProps & { filled?: boolean }) {
  return (
    <Svg {...base(size)}>
      <Path
        d="M12 21s-7-4.6-9.3-9C1.2 8.7 2.7 5 6 5c2 0 3.2 1.2 4 2.3C10.8 6.2 12 5 14 5c3.3 0 4.8 3.7 3.3 7-2.3 4.4-9.3 9-9.3 9z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function HomeIcon({ size = 24, color = '#9aa8a1' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M4 11l8-6 8 6v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1v-8z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </Svg>
  );
}

export function UserIcon({ size = 24, color = '#9aa8a1' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={8} r={4} stroke={color} strokeWidth={2} />
      <Path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function TimerIcon({ size = 15, color = '#fff' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={13} r={8} stroke={color} strokeWidth={2} />
      <Path d="M12 9v4l2.5 2M9 2h6" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function SendIcon({ size = 17, color = '#fff' }: IconProps) {
  return (
    <Svg {...base(size)}>
      <Path d="M4 12l16-8-6 8 6 8-16-8z" fill={color} />
    </Svg>
  );
}

export function ShieldCheckIcon({ size = 18, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M9 12l2 2 4-4" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function LocationIcon({ size = 18, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M12 21s-7-5-7-11a7 7 0 0114 0c0 6-7 11-7 11z" stroke={color} strokeWidth={2} />
      <Circle cx={12} cy={10} r={2.4} stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function DocIcon({ size = 18, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={5} y={3} width={14} height={18} rx={2} stroke={color} strokeWidth={2} />
      <Path d="M8 8h8M8 12h8M8 16h5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function HelpIcon({ size = 18, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={2} />
      <Path d="M9.5 9.5a2.5 2.5 0 013.9-1.6c1.4 1 .6 2.6-.9 3.1-.6.2-1 .7-1 1.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Circle cx={11.5} cy={16.5} r={1} fill={color} />
    </Svg>
  );
}

export function LogoutIcon({ size = 18, color = '#e04545' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M14 4H6a2 2 0 00-2 2v12a2 2 0 002 2h8M17 8l4 4-4 4M21 12H9" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function PaymentCardIcon({ size = 18, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={6} width={18} height={12} rx={3} stroke={color} strokeWidth={2} />
      <Path d="M3 10h18" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function DashboardIcon({ size = 20, color = 'currentColor' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={3} width={8} height={8} rx={2} stroke={color} strokeWidth={2} />
      <Rect x={13} y={3} width={8} height={5} rx={2} stroke={color} strokeWidth={2} />
      <Rect x={13} y={11} width={8} height={10} rx={2} stroke={color} strokeWidth={2} />
      <Rect x={3} y={14} width={8} height={7} rx={2} stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function OrdersIcon({ size = 20, color = 'currentColor' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={4} y={3} width={16} height={18} rx={2.5} stroke={color} strokeWidth={2} />
      <Path d="M8 8h8M8 12h8M8 16h5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function SalesIcon({ size = 20, color = 'currentColor' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M4 19V5M4 15l4-4 4 3 8-8" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M20 6v4h-4" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function CustomersIcon({ size = 20, color = 'currentColor' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={9} cy={8} r={3.4} stroke={color} strokeWidth={2} />
      <Path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path d="M16 5a3 3 0 010 6M18 20c0-2.4-.9-4-2.5-5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function BellIcon({ size = 19, color = '#16231d' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M6 9a6 6 0 0112 0c0 5 2 6 2 6H4s2-1 2-6z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M10 19a2 2 0 004 0" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function CalendarIcon({ size = 15, color = 'currentColor' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={5} width={18} height={16} rx={2} stroke={color} strokeWidth={2} />
      <Path d="M3 9h18M8 3v4M16 3v4" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function DownloadIcon({ size = 13, color = 'currentColor' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function EditIcon({ size = 15, color = '#5f6f67' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M4 20h4L18 10l-4-4L4 16v4z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M14 6l4 4" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function TrashIcon({ size = 15, color = '#c9531c' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M5 7h14M10 7V5h4v2M6 7l1 13h10l1-13" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function MessageIcon({ size = 14, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M4 5h16v11H8l-4 4V5z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </Svg>
  );
}

export function RevenueIcon({ size = 19, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M12 3v18M8 7h6a2.5 2.5 0 010 5H9a2.5 2.5 0 000 5h7" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function OrdersKpiIcon({ size = 19, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M4 7h16l-1.3 12H5.3L4 7z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M9 7a3 3 0 016 0" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function NewCustomersIcon({ size = 19, color = '#ee6c2b' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={8} r={3.6} stroke={color} strokeWidth={2} />
      <Path d="M5 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function CheckCircleIcon({ size = 42, color = '#1b8a5a' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={12} r={10} fill={color} />
      <Path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function TrophyIcon({ size = 40, color = '#fff' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Path d="M6 4h12v3a6 6 0 01-12 0V4z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path
        d="M6 5H3v1a3 3 0 003 3M18 5h3v1a3 3 0 01-3 3M9 15h6M12 12v3M8 20h8"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SadCircleIcon({ size = 36, color = '#ee6c2b' }: IconProps) {
  return (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={2} />
      <Path d="M12 7v6M12 16.5v.4" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}
