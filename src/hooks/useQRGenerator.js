import { useRef, useEffect, useCallback } from 'react';
import QRCodeStyling from 'qr-code-styling';
import useQRStore from '../store/useQRStore';
import { formatQRData } from '../utils/qrDataFormatters';

export default function useQRGenerator() {
    const qrRef = useRef(null);
    const instanceRef = useRef(null);
    const { data, style } = useQRStore();

    const qrData = formatQRData(data.type, data.fields);

    const getOptions = useCallback(() => {
        const opts = {
            width: style.size,
            height: style.size,
            data: qrData || ' ',
            margin: style.quietZone * 8,
            qrOptions: {
                errorCorrectionLevel: style.errorCorrection,
            },
            dotsOptions: {
                type: style.dotStyle,
            },
            cornersSquareOptions: {
                type: style.cornerSquareStyle,
            },
            cornersDotOptions: {
                type: style.cornerDotStyle,
            },
            backgroundOptions: {
                color: style.bgTransparent ? 'transparent' : style.bgColor,
            },
        };

        if (style.gradientEnabled) {
            opts.dotsOptions.gradient = {
                type: style.gradientType,
                rotation: (style.gradientAngle * Math.PI) / 180,
                colorStops: [
                    { offset: 0, color: style.gradientColor1 },
                    { offset: 1, color: style.gradientColor2 },
                ],
            };
        } else {
            opts.dotsOptions.color = style.fgColor;
        }

        if (style.logo) {
            opts.image = style.logo;
            opts.imageOptions = {
                crossOrigin: 'anonymous',
                margin: style.logoMargin,
                imageSize: style.logoSize,
                hideBackgroundDots: true,
            };
        }

        return opts;
    }, [qrData, style]);

    useEffect(() => {
        if (!instanceRef.current) {
            instanceRef.current = new QRCodeStyling(getOptions());
        } else {
            instanceRef.current.update(getOptions());
        }
    }, [getOptions]);

    useEffect(() => {
        if (qrRef.current && instanceRef.current) {
            qrRef.current.innerHTML = '';
            instanceRef.current.append(qrRef.current);
        }
    }, []);

    const download = useCallback(async (format = 'png') => {
        if (!instanceRef.current) return;
        const ext = format === 'webp' ? 'png' : format;
        await instanceRef.current.download({
            name: 'qr-studio-pro',
            extension: ext,
        });
    }, []);

    const getBlob = useCallback(async (format = 'png') => {
        if (!instanceRef.current) return null;
        return await instanceRef.current.getRawData(format);
    }, []);

    return { qrRef, instanceRef, download, getBlob, qrData, getOptions };
}
