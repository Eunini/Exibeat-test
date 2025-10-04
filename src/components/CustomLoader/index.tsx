'use client'

import React, { useEffect, useRef } from 'react';
import Lottie, { LottieRefCurrentProps } from 'lottie-react';
import loadingAnimation from './loading.json';

interface CustomLoaderProps {
    /**
     * Width of the loader in pixels
     * @default 80
     */
    width?: number;
    /**
     * Height of the loader in pixels
     * @default 80
     */
    height?: number;
    /**
     * Additional CSS classes to apply to the loader container
     */
    className?: string;
    /**
     * Whether the animation should loop
     * @default true
     */
    loop?: boolean;
    /**
     * Whether the animation should autoplay
     * @default true
     */
    autoplay?: boolean;
    /**
     * Animation speed multiplier
     * @default 1
     */
    speed?: number;
    /**
     * Animation direction: 1 for normal (counter-clockwise), -1 for reverse (clockwise)
     * @default -1
     */
    direction?: 1 | -1;
}

const CustomLoader: React.FC<CustomLoaderProps> = ({
    width = 80,
    height = 80,
    className = '',
    loop = true,
    autoplay = true,
    speed = 1,
    direction = -1,
}) => {
    const lottieRef = useRef<LottieRefCurrentProps>(null);

    useEffect(() => {
        if (lottieRef.current) {
            lottieRef.current.setSpeed(speed);
            lottieRef.current.setDirection(direction as 1 | -1);
        }
    }, [speed, direction]);

    const lottieOptions = {
        loop,
        autoplay,
        animationData: loadingAnimation,
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid slice'
        }
    };

    return (
        <div
            className={`flex items-center justify-center ${className}`}
            style={{ width, height }}
        >
            <Lottie
                {...lottieOptions}
                lottieRef={lottieRef}
                style={{ width: '100%', height: '100%' }}
            />
        </div>
    );
};

export default CustomLoader; 