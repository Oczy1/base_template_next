import { rem } from "@mantine/core"


interface LogoProps extends React.ComponentPropsWithoutRef<'svg'> {
    size?: number | string
    color?: string
    bg?: string
}
export interface DotsProps extends React.ComponentPropsWithoutRef<'svg'> {
    size?: number;
    radius?: number;
}



export function Logo({ size, color, style, stroke, bg, ...others }: LogoProps) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" fill="none"
            style={{ width: rem(size), height: rem(size), ...style }}
            {...others}>
            <path d="M250 0C388.071 0 500 111.929 500 250C500 388.071 388.071 500 250 500C111.929 500 0 388.071 0 250C0 111.929 111.929 0 250 0ZM228.666 131.789C220.228 125.574 208.316 127.329 202.057 135.705H202.056C195.796 144.078 197.561 155.913 205.999 162.125C235.121 183.575 251.823 216.378 251.823 252.13C251.823 287.882 235.121 320.69 205.999 342.136C197.563 348.351 195.794 360.179 202.056 368.556C208.316 376.933 220.228 378.685 228.666 372.472C237.627 365.867 245.845 358.309 253.175 349.932H307.105C317.611 349.931 326.128 341.476 326.128 331.046C326.128 320.616 317.611 312.16 307.105 312.16H277.315C285.511 293.566 289.868 273.237 289.868 252.13C289.868 231.023 285.511 210.694 277.316 192.101H307.106C317.611 192.1 326.128 183.646 326.128 173.216C326.128 162.786 317.611 154.329 307.105 154.329H253.175C245.845 145.951 237.627 138.393 228.666 131.789ZM200.188 218.296C184.617 218.296 171.992 230.919 171.992 246.491C171.992 262.063 184.616 274.688 200.188 274.688C215.76 274.687 228.383 262.063 228.383 246.491C228.383 230.919 215.76 218.296 200.188 218.296Z" fill={color || "#339AF0"} />
        </svg>
    )
}

export function Illustration(props: React.ComponentPropsWithoutRef<'svg'>) {
    return (
        <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 362 145' {...props}>
            <path
                fill='currentColor'
                d='M62.6 142c-2.133 0-3.2-1.067-3.2-3.2V118h-56c-2 0-3-1-3-3V92.8c0-1.333.4-2.733 1.2-4.2L58.2 4c.8-1.333 2.067-2 3.8-2h28c2 0 3 1 3 3v85.4h11.2c.933 0 1.733.333 2.4 1 .667.533 1 1.267 1 2.2v21.2c0 .933-.333 1.733-1 2.4-.667.533-1.467.8-2.4.8H93v20.8c0 2.133-1.067 3.2-3.2 3.2H62.6zM33 90.4h26.4V51.2L33 90.4zM181.67 144.6c-7.333 0-14.333-1.333-21-4-6.666-2.667-12.866-6.733-18.6-12.2-5.733-5.467-10.266-13-13.6-22.6-3.333-9.6-5-20.667-5-33.2 0-12.533 1.667-23.6 5-33.2 3.334-9.6 7.867-17.133 13.6-22.6 5.734-5.467 11.934-9.533 18.6-12.2 6.667-2.8 13.667-4.2 21-4.2 7.467 0 14.534 1.4 21.2 4.2 6.667 2.667 12.8 6.733 18.4 12.2 5.734 5.467 10.267 13 13.6 22.6 3.334 9.6 5 20.667 5 33.2 0 12.533-1.666 23.6-5 33.2-3.333 9.6-7.866 17.133-13.6 22.6-5.6 5.467-11.733 9.533-18.4 12.2-6.666 2.667-13.733 4-21.2 4zm0-31c9.067 0 15.6-3.733 19.6-11.2 4.134-7.6 6.2-17.533 6.2-29.8s-2.066-22.2-6.2-29.8c-4.133-7.6-10.666-11.4-19.6-11.4-8.933 0-15.466 3.8-19.6 11.4-4 7.6-6 17.533-6 29.8s2 22.2 6 29.8c4.134 7.467 10.667 11.2 19.6 11.2zM316.116 142c-2.134 0-3.2-1.067-3.2-3.2V118h-56c-2 0-3-1-3-3V92.8c0-1.333.4-2.733 1.2-4.2l56.6-84.6c.8-1.333 2.066-2 3.8-2h28c2 0 3 1 3 3v85.4h11.2c.933 0 1.733.333 2.4 1 .666.533 1 1.267 1 2.2v21.2c0 .933-.334 1.733-1 2.4-.667.533-1.467.8-2.4.8h-11.2v20.8c0 2.133-1.067 3.2-3.2 3.2h-27.2zm-29.6-51.6h26.4V51.2l-26.4 39.2z'
            />
        </svg>
    )
}

export function Dots({ size = 185, radius = 2.5, ...others }: DotsProps) {
    return (
        <svg
            aria-hidden
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 185 185"
            width={size}
            height={size}
            {...others}
        >
            <rect width="5" height="5" rx={radius} />
            <rect width="5" height="5" x="60" rx={radius} />
            <rect width="5" height="5" x="120" rx={radius} />
            <rect width="5" height="5" x="20" rx={radius} />
            <rect width="5" height="5" x="80" rx={radius} />
            <rect width="5" height="5" x="140" rx={radius} />
            <rect width="5" height="5" x="40" rx={radius} />
            <rect width="5" height="5" x="100" rx={radius} />
            <rect width="5" height="5" x="160" rx={radius} />
            <rect width="5" height="5" x="180" rx={radius} />
            <rect width="5" height="5" y="20" rx={radius} />
            <rect width="5" height="5" x="60" y="20" rx={radius} />
            <rect width="5" height="5" x="120" y="20" rx={radius} />
            <rect width="5" height="5" x="20" y="20" rx={radius} />
            <rect width="5" height="5" x="80" y="20" rx={radius} />
            <rect width="5" height="5" x="140" y="20" rx={radius} />
            <rect width="5" height="5" x="40" y="20" rx={radius} />
            <rect width="5" height="5" x="100" y="20" rx={radius} />
            <rect width="5" height="5" x="160" y="20" rx={radius} />
            <rect width="5" height="5" x="180" y="20" rx={radius} />
            <rect width="5" height="5" y="40" rx={radius} />
            <rect width="5" height="5" x="60" y="40" rx={radius} />
            <rect width="5" height="5" x="120" y="40" rx={radius} />
            <rect width="5" height="5" x="20" y="40" rx={radius} />
            <rect width="5" height="5" x="80" y="40" rx={radius} />
            <rect width="5" height="5" x="140" y="40" rx={radius} />
            <rect width="5" height="5" x="40" y="40" rx={radius} />
            <rect width="5" height="5" x="100" y="40" rx={radius} />
            <rect width="5" height="5" x="160" y="40" rx={radius} />
            <rect width="5" height="5" x="180" y="40" rx={radius} />
            <rect width="5" height="5" y="60" rx={radius} />
            <rect width="5" height="5" x="60" y="60" rx={radius} />
            <rect width="5" height="5" x="120" y="60" rx={radius} />
            <rect width="5" height="5" x="20" y="60" rx={radius} />
            <rect width="5" height="5" x="80" y="60" rx={radius} />
            <rect width="5" height="5" x="140" y="60" rx={radius} />
            <rect width="5" height="5" x="40" y="60" rx={radius} />
            <rect width="5" height="5" x="100" y="60" rx={radius} />
            <rect width="5" height="5" x="160" y="60" rx={radius} />
            <rect width="5" height="5" x="180" y="60" rx={radius} />
            <rect width="5" height="5" y="80" rx={radius} />
            <rect width="5" height="5" x="60" y="80" rx={radius} />
            <rect width="5" height="5" x="120" y="80" rx={radius} />
            <rect width="5" height="5" x="20" y="80" rx={radius} />
            <rect width="5" height="5" x="80" y="80" rx={radius} />
            <rect width="5" height="5" x="140" y="80" rx={radius} />
            <rect width="5" height="5" x="40" y="80" rx={radius} />
            <rect width="5" height="5" x="100" y="80" rx={radius} />
            <rect width="5" height="5" x="160" y="80" rx={radius} />
            <rect width="5" height="5" x="180" y="80" rx={radius} />
            <rect width="5" height="5" y="100" rx={radius} />
            <rect width="5" height="5" x="60" y="100" rx={radius} />
            <rect width="5" height="5" x="120" y="100" rx={radius} />
            <rect width="5" height="5" x="20" y="100" rx={radius} />
            <rect width="5" height="5" x="80" y="100" rx={radius} />
            <rect width="5" height="5" x="140" y="100" rx={radius} />
            <rect width="5" height="5" x="40" y="100" rx={radius} />
            <rect width="5" height="5" x="100" y="100" rx={radius} />
            <rect width="5" height="5" x="160" y="100" rx={radius} />
            <rect width="5" height="5" x="180" y="100" rx={radius} />
            <rect width="5" height="5" y="120" rx={radius} />
            <rect width="5" height="5" x="60" y="120" rx={radius} />
            <rect width="5" height="5" x="120" y="120" rx={radius} />
            <rect width="5" height="5" x="20" y="120" rx={radius} />
            <rect width="5" height="5" x="80" y="120" rx={radius} />
            <rect width="5" height="5" x="140" y="120" rx={radius} />
            <rect width="5" height="5" x="40" y="120" rx={radius} />
            <rect width="5" height="5" x="100" y="120" rx={radius} />
            <rect width="5" height="5" x="160" y="120" rx={radius} />
            <rect width="5" height="5" x="180" y="120" rx={radius} />
            <rect width="5" height="5" y="140" rx={radius} />
            <rect width="5" height="5" x="60" y="140" rx={radius} />
            <rect width="5" height="5" x="120" y="140" rx={radius} />
            <rect width="5" height="5" x="20" y="140" rx={radius} />
            <rect width="5" height="5" x="80" y="140" rx={radius} />
            <rect width="5" height="5" x="140" y="140" rx={radius} />
            <rect width="5" height="5" x="40" y="140" rx={radius} />
            <rect width="5" height="5" x="100" y="140" rx={radius} />
            <rect width="5" height="5" x="160" y="140" rx={radius} />
            <rect width="5" height="5" x="180" y="140" rx={radius} />
            <rect width="5" height="5" y="160" rx={radius} />
            <rect width="5" height="5" x="60" y="160" rx={radius} />
            <rect width="5" height="5" x="120" y="160" rx={radius} />
            <rect width="5" height="5" x="20" y="160" rx={radius} />
            <rect width="5" height="5" x="80" y="160" rx={radius} />
            <rect width="5" height="5" x="140" y="160" rx={radius} />
            <rect width="5" height="5" x="40" y="160" rx={radius} />
            <rect width="5" height="5" x="100" y="160" rx={radius} />
            <rect width="5" height="5" x="160" y="160" rx={radius} />
            <rect width="5" height="5" x="180" y="160" rx={radius} />
            <rect width="5" height="5" y="180" rx={radius} />
            <rect width="5" height="5" x="60" y="180" rx={radius} />
            <rect width="5" height="5" x="120" y="180" rx={radius} />
            <rect width="5" height="5" x="20" y="180" rx={radius} />
            <rect width="5" height="5" x="80" y="180" rx={radius} />
            <rect width="5" height="5" x="140" y="180" rx={radius} />
            <rect width="5" height="5" x="40" y="180" rx={radius} />
            <rect width="5" height="5" x="100" y="180" rx={radius} />
            <rect width="5" height="5" x="160" y="180" rx={radius} />
            <rect width="5" height="5" x="180" y="180" rx={radius} />
        </svg>
    );
}