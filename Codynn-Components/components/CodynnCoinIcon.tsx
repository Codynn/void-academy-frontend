import Image from "next/image";
import { DomainUrl } from "../constants/DomainUrl";

export const CoinIcon = ({ size = 14 }: { size?: number }) => (
  <Image
    unoptimized
    src={`${DomainUrl}/coins/codynnCoin.png`}
    alt="coins"
    width={size}
    height={size}
  />
);
