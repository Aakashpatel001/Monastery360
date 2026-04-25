/**
 * shareUtils.js - Utility functions for sharing monastery/artifact links
 * Uses Web Share API with clipboard fallback
 */

function getBaseUrl() {
    if (typeof window !== 'undefined') {
        return window.location.origin;
    }
    return '';
}

function showToast(message) {
    if (typeof window === 'undefined') return;
    // Remove existing toast
    const existing = document.getElementById('share-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'share-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: #1a1a1a;
        color: #d4af37;
        padding: 12px 24px;
        border-radius: 9999px;
        font-size: 14px;
        font-weight: 600;
        z-index: 99999;
        box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        animation: toastFadeIn 0.3s ease;
        pointer-events: none;
    `;
    document.body.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 2500);
}

async function copyToClipboard(url) {
    try {
        await navigator.clipboard.writeText(url);
        showToast('🔗 Link copied to clipboard!');
    } catch {
        // Fallback for older browsers
        const el = document.createElement('textarea');
        el.value = url;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        showToast('🔗 Link copied!');
    }
}

export async function shareMonastery(monastery) {
    const url = `${getBaseUrl()}/?monastery=${monastery.id}`;
    const shareData = {
        title: `${monastery.name} — Monastery360`,
        text: monastery.description || 'Explore this sacred monastery in Sikkim',
        url,
    };
    try {
        if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
            await navigator.share(shareData);
        } else {
            await copyToClipboard(url);
        }
    } catch (e) {
        if (e.name !== 'AbortError') await copyToClipboard(url);
    }
}

export async function shareVRTour(monastery) {
    const url = `${getBaseUrl()}/?monastery=${monastery.id}&view=vr`;
    const shareData = {
        title: `${monastery.name} — 360° VR Tour on Monastery360`,
        text: `Experience ${monastery.name} in immersive 360° VR`,
        url,
    };
    try {
        if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
            await navigator.share(shareData);
        } else {
            await copyToClipboard(url);
        }
    } catch (e) {
        if (e.name !== 'AbortError') await copyToClipboard(url);
    }
}

export async function shareArtifact(artifact) {
    const url = `${getBaseUrl()}/?artifact=${artifact.id}`;
    const shareData = {
        title: `${artifact.title || 'Artifact'} — Monastery360`,
        text: artifact.description || 'A historic artifact from Sikkim monasteries',
        url,
    };
    try {
        if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
            await navigator.share(shareData);
        } else {
            await copyToClipboard(url);
        }
    } catch (e) {
        if (e.name !== 'AbortError') await copyToClipboard(url);
    }
}
