'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface AppImageProps {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    className?: string;
    priority?: boolean;
    quality?: number;
    fill?: boolean;
    sizes?: string;
    onClick?: () => void;
    fallbackSrc?: string;
    [key: string]: any;
}

function AppImage({
    src,
    alt,
    width,
    height,
    className = '',
    priority = false,
    quality = 75,
    fill = false,
    sizes,
    onClick,
    fallbackSrc = '/assets/images/no_image.png',
    ...props
}: AppImageProps) {
    const [imageSrc, setImageSrc] = useState(src);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    const isExternal = imageSrc.startsWith('http://') || imageSrc.startsWith('https://');

    const handleError = () => {
        if (!hasError && imageSrc !== fallbackSrc) {
            setImageSrc(fallbackSrc);
            setHasError(true);
        }
        setIsLoading(false);
    };

    const handleLoad = () => {
        setIsLoading(false);
    };

    const loadingClass = isLoading ? 'bg-gray-200' : '';
    const clickClass = onClick ? 'cursor-pointer hover:opacity-90 transition-opacity' : '';

    // External images use plain <img> tag (avoids Next.js image optimization issues)
    if (isExternal) {
        if (fill) {
            return (
                <img
                    src={imageSrc}
                    alt={alt}
                    className={`absolute inset-0 w-full h-full ${loadingClass} ${clickClass} ${className}`}
                    onError={handleError}
                    onLoad={handleLoad}
                    onClick={onClick}
                    {...props}
                />
            );
        }

        return (
            <img
                src={imageSrc}
                alt={alt}
                width={width}
                height={height}
                className={`${loadingClass} ${clickClass} ${className}`}
                onError={handleError}
                onLoad={handleLoad}
                onClick={onClick}
                {...props}
            />
        );
    }

    // Local images use Next.js Image for optimization
    if (fill) {
        return (
            <Image
                src={imageSrc}
                alt={alt}
                fill
                sizes={sizes || '100vw'}
                priority={priority}
                quality={quality}
                className={`${loadingClass} ${clickClass} ${className}`}
                style={{ objectFit: 'cover' }}
                onError={handleError}
                onLoad={handleLoad}
                onClick={onClick}
                {...props}
            />
        );
    }

    return (
        <Image
            src={imageSrc}
            alt={alt}
            width={width || 400}
            height={height || 300}
            priority={priority}
            quality={quality}
            className={`${loadingClass} ${clickClass} ${className}`}
            onError={handleError}
            onLoad={handleLoad}
            onClick={onClick}
            {...props}
        />
    );
}

export default AppImage;