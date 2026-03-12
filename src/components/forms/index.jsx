import React from 'react';
import useQRStore from '../../store/useQRStore';

const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
};

/* ── URL Form ── */
export function URLForm() {
    const { data, setData } = useQRStore();
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="url-input">Website URL</label>
                <input
                    id="url-input"
                    type="url"
                    placeholder="https://example.com"
                    value={data.fields.url || ''}
                    onChange={(e) => setData({ fields: { ...data.fields, url: e.target.value }, content: e.target.value })}
                    autoFocus
                />
            </div>
        </div>
    );
}

/* ── Text Form ── */
export function TextForm() {
    const { data, setData } = useQRStore();
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="text-input">Your Text</label>
                <textarea
                    id="text-input"
                    rows={4}
                    placeholder="Enter any text..."
                    value={data.fields.text || ''}
                    onChange={(e) => setData({ fields: { ...data.fields, text: e.target.value }, content: e.target.value })}
                    style={{ resize: 'vertical', minHeight: '100px' }}
                />
            </div>
        </div>
    );
}

/* ── Email Form ── */
export function EmailForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="email-to">To Address</label>
                <input id="email-to" type="email" placeholder="hello@example.com" value={f.to || ''} onChange={(e) => update('to', e.target.value)} />
            </div>
            <div>
                <label htmlFor="email-subject">Subject</label>
                <input id="email-subject" type="text" placeholder="Subject line..." value={f.subject || ''} onChange={(e) => update('subject', e.target.value)} />
            </div>
            <div>
                <label htmlFor="email-body">Body</label>
                <textarea id="email-body" rows={3} placeholder="Email body..." value={f.body || ''} onChange={(e) => update('body', e.target.value)} style={{ resize: 'vertical' }} />
            </div>
        </div>
    );
}

/* ── Phone Form ── */
export function PhoneForm() {
    const { data, setData } = useQRStore();
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="phone-input">Phone Number</label>
                <input id="phone-input" type="tel" placeholder="+1 (555) 123-4567" value={data.fields.phone || ''} onChange={(e) => setData({ fields: { ...data.fields, phone: e.target.value }, content: e.target.value })} />
            </div>
        </div>
    );
}

/* ── SMS Form ── */
export function SMSForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="sms-phone">Phone Number</label>
                <input id="sms-phone" type="tel" placeholder="+1 (555) 123-4567" value={f.phone || ''} onChange={(e) => update('phone', e.target.value)} />
            </div>
            <div>
                <label htmlFor="sms-message">Message</label>
                <textarea id="sms-message" rows={3} placeholder="Your SMS message..." value={f.message || ''} onChange={(e) => update('message', e.target.value)} style={{ resize: 'vertical' }} />
            </div>
        </div>
    );
}

/* ── Wi-Fi Form ── */
export function WiFiForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="wifi-ssid">Network Name (SSID)</label>
                <input id="wifi-ssid" type="text" placeholder="My Wi-Fi Network" value={f.ssid || ''} onChange={(e) => update('ssid', e.target.value)} />
            </div>
            <div>
                <label htmlFor="wifi-password">Password</label>
                <input id="wifi-password" type="text" placeholder="Password" value={f.password || ''} onChange={(e) => update('password', e.target.value)} />
            </div>
            <div>
                <label htmlFor="wifi-encryption">Encryption</label>
                <select id="wifi-encryption" value={f.encryption || 'WPA'} onChange={(e) => update('encryption', e.target.value)}>
                    <option value="WPA">WPA / WPA2</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">None</option>
                </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input id="wifi-hidden" type="checkbox" checked={f.hidden || false} onChange={(e) => update('hidden', e.target.checked)} style={{ width: 'auto' }} />
                <label htmlFor="wifi-hidden" style={{ margin: 0 }}>Hidden Network</label>
            </div>
        </div>
    );
}

/* ── vCard Form ── */
export function VCardForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                    <label htmlFor="vcard-first">First Name</label>
                    <input id="vcard-first" placeholder="John" value={f.firstName || ''} onChange={(e) => update('firstName', e.target.value)} />
                </div>
                <div>
                    <label htmlFor="vcard-last">Last Name</label>
                    <input id="vcard-last" placeholder="Doe" value={f.lastName || ''} onChange={(e) => update('lastName', e.target.value)} />
                </div>
            </div>
            <div>
                <label htmlFor="vcard-org">Organization</label>
                <input id="vcard-org" placeholder="Company Inc." value={f.org || ''} onChange={(e) => update('org', e.target.value)} />
            </div>
            <div>
                <label htmlFor="vcard-email">Email</label>
                <input id="vcard-email" type="email" placeholder="john@example.com" value={f.email || ''} onChange={(e) => update('email', e.target.value)} />
            </div>
            <div>
                <label htmlFor="vcard-phone">Phone</label>
                <input id="vcard-phone" type="tel" placeholder="+1 (555) 123-4567" value={f.phone || ''} onChange={(e) => update('phone', e.target.value)} />
            </div>
            <div>
                <label htmlFor="vcard-website">Website</label>
                <input id="vcard-website" type="url" placeholder="https://johndoe.com" value={f.website || ''} onChange={(e) => update('website', e.target.value)} />
            </div>
            <div>
                <label htmlFor="vcard-address">Address</label>
                <input id="vcard-address" placeholder="123 Main St, City" value={f.address || ''} onChange={(e) => update('address', e.target.value)} />
            </div>
        </div>
    );
}

/* ── Calendar Event Form ── */
export function CalendarForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="cal-title">Event Title</label>
                <input id="cal-title" placeholder="Team Meeting" value={f.title || ''} onChange={(e) => update('title', e.target.value)} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                    <label htmlFor="cal-start">Start Date & Time</label>
                    <input id="cal-start" type="datetime-local" value={f.start || ''} onChange={(e) => update('start', e.target.value)} />
                </div>
                <div>
                    <label htmlFor="cal-end">End Date & Time</label>
                    <input id="cal-end" type="datetime-local" value={f.end || ''} onChange={(e) => update('end', e.target.value)} />
                </div>
            </div>
            <div>
                <label htmlFor="cal-location">Location</label>
                <input id="cal-location" placeholder="Conference Room A" value={f.location || ''} onChange={(e) => update('location', e.target.value)} />
            </div>
            <div>
                <label htmlFor="cal-desc">Description</label>
                <textarea id="cal-desc" rows={2} placeholder="Meeting notes..." value={f.description || ''} onChange={(e) => update('description', e.target.value)} style={{ resize: 'vertical' }} />
            </div>
        </div>
    );
}

/* ── Geo Location Form ── */
export function GeoForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                    <label htmlFor="geo-lat">Latitude</label>
                    <input id="geo-lat" type="number" step="any" placeholder="37.7749" value={f.latitude || ''} onChange={(e) => update('latitude', e.target.value)} />
                </div>
                <div>
                    <label htmlFor="geo-lon">Longitude</label>
                    <input id="geo-lon" type="number" step="any" placeholder="-122.4194" value={f.longitude || ''} onChange={(e) => update('longitude', e.target.value)} />
                </div>
            </div>
        </div>
    );
}

/* ── Crypto Form ── */
export function CryptoForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="crypto-currency">Currency</label>
                <select id="crypto-currency" value={f.currency || 'bitcoin'} onChange={(e) => update('currency', e.target.value)}>
                    <option value="bitcoin">Bitcoin (BTC)</option>
                    <option value="ethereum">Ethereum (ETH)</option>
                    <option value="litecoin">Litecoin (LTC)</option>
                </select>
            </div>
            <div>
                <label htmlFor="crypto-address">Wallet Address</label>
                <input id="crypto-address" placeholder="1A1zP1eP5QGefi2DMPTf..." value={f.address || ''} onChange={(e) => update('address', e.target.value)} style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }} />
            </div>
            <div>
                <label htmlFor="crypto-amount">Amount (optional)</label>
                <input id="crypto-amount" type="number" step="any" placeholder="0.001" value={f.amount || ''} onChange={(e) => update('amount', e.target.value)} />
            </div>
        </div>
    );
}

/* ── WhatsApp Form ── */
export function WhatsAppForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="wa-phone">Phone Number (with country code)</label>
                <input id="wa-phone" type="tel" placeholder="+1 555 123 4567" value={f.phone || ''} onChange={(e) => update('phone', e.target.value)} />
            </div>
            <div>
                <label htmlFor="wa-message">Pre-filled Message (optional)</label>
                <textarea id="wa-message" rows={3} placeholder="Hi there! I saw your..." value={f.message || ''} onChange={(e) => update('message', e.target.value)} style={{ resize: 'vertical' }} />
            </div>
        </div>
    );
}

/* ── Zoom Form ── */
export function ZoomForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="zoom-id">Meeting ID</label>
                <input id="zoom-id" placeholder="123 456 7890" value={f.meetingId || ''} onChange={(e) => update('meetingId', e.target.value)} style={{ fontFamily: 'var(--font-mono)' }} />
            </div>
            <div>
                <label htmlFor="zoom-passcode">Passcode (optional)</label>
                <input id="zoom-passcode" placeholder="abc123" value={f.passcode || ''} onChange={(e) => update('passcode', e.target.value)} />
            </div>
        </div>
    );
}

/* ── App Store Link Form ── */
export function AppStoreForm() {
    const { data, setData } = useQRStore();
    const f = data.fields;
    const update = (key, val) => setData({ fields: { ...f, [key]: val } });
    return (
        <div style={formStyle}>
            <div>
                <label htmlFor="app-platform">Platform</label>
                <select id="app-platform" value={f.platform || 'ios'} onChange={(e) => update('platform', e.target.value)}>
                    <option value="ios">iOS (App Store)</option>
                    <option value="android">Android (Google Play)</option>
                </select>
            </div>
            <div>
                <label htmlFor="app-url">Store URL</label>
                <input id="app-url" type="url" placeholder="https://apps.apple.com/app/..." value={f.url || ''} onChange={(e) => update('url', e.target.value)} />
            </div>
        </div>
    );
}
