/* ═══════════════════════════════════════════
   QR Data Formatters
   Convert form input to QR-encodable strings
   ═══════════════════════════════════════════ */

export const formatQRData = (type, fields) => {
    switch (type) {
        case 'url':
            return fields.url || '';

        case 'text':
            return fields.text || '';

        case 'email':
            return `mailto:${fields.to || ''}?subject=${encodeURIComponent(fields.subject || '')}&body=${encodeURIComponent(fields.body || '')}`;

        case 'phone':
            return `tel:${fields.phone || ''}`;

        case 'sms':
            return `smsto:${fields.phone || ''}:${fields.message || ''}`;

        case 'wifi': {
            const hidden = fields.hidden ? 'H:true;' : '';
            return `WIFI:T:${fields.encryption || 'WPA'};S:${fields.ssid || ''};P:${fields.password || ''};${hidden};`;
        }

        case 'vcard':
            return [
                'BEGIN:VCARD',
                'VERSION:3.0',
                `N:${fields.lastName || ''};${fields.firstName || ''};;;`,
                `FN:${fields.firstName || ''} ${fields.lastName || ''}`,
                fields.org ? `ORG:${fields.org}` : '',
                fields.email ? `EMAIL:${fields.email}` : '',
                fields.phone ? `TEL:${fields.phone}` : '',
                fields.address ? `ADR:;;${fields.address};;;;` : '',
                fields.website ? `URL:${fields.website}` : '',
                'END:VCARD',
            ].filter(Boolean).join('\n');

        case 'calendar': {
            const fmt = (d) => d ? d.replace(/[-:]/g, '').replace('T', 'T') + '00' : '';
            return [
                'BEGIN:VEVENT',
                `SUMMARY:${fields.title || ''}`,
                `DTSTART:${fmt(fields.start)}`,
                `DTEND:${fmt(fields.end)}`,
                fields.location ? `LOCATION:${fields.location}` : '',
                fields.description ? `DESCRIPTION:${fields.description}` : '',
                'END:VEVENT',
            ].filter(Boolean).join('\n');
        }

        case 'geo':
            return `geo:${fields.latitude || 0},${fields.longitude || 0}`;

        case 'crypto':
            return `${(fields.currency || 'bitcoin').toLowerCase()}:${fields.address || ''}${fields.amount ? '?amount=' + fields.amount : ''}`;

        case 'whatsapp':
            return `https://wa.me/${(fields.phone || '').replace(/[^0-9]/g, '')}${fields.message ? '?text=' + encodeURIComponent(fields.message) : ''}`;

        case 'zoom':
            return `https://zoom.us/j/${fields.meetingId || ''}${fields.passcode ? '?pwd=' + fields.passcode : ''}`;

        case 'appstore':
            return fields.url || '';

        default:
            return '';
    }
};

export const getTypeLabel = (type) => {
    const labels = {
        url: 'URL / Link',
        text: 'Plain Text',
        email: 'Email',
        phone: 'Phone',
        sms: 'SMS',
        wifi: 'Wi-Fi',
        vcard: 'Contact (vCard)',
        calendar: 'Calendar Event',
        geo: 'Geo Location',
        crypto: 'Crypto',
        whatsapp: 'WhatsApp',
        zoom: 'Zoom',
        appstore: 'App Store',
    };
    return labels[type] || type;
};
