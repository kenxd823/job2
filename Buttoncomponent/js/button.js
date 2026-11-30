const BUTTON_VARIANTS = {
    default: {
        label: 'Default Button',
        description: 'ปุ่มสีทึบ (Solid)'
    },
    outline: {
        label: 'Outline Button',
        description: 'ปุ่มมีเส้นขอบ (Bordered)'
    },
    ghost: {
        label: 'Ghost Button',
        description: 'ไม่มีพื้นหลัง ไม่มีขอบ'
    },
    error: {
        label: 'Error Button',
        description: 'ปุ่มสีแดงสำหรับแจ้งเตือนหรือการลบ'
    }
};

/**
 * สร้าง Button Component ตามอัตลักษณ์ที่กำหนด (default, outline, ghost, error)
 */
function createButton({ variant = 'default', label, disabled = false, onClick }) {
    const validVariant = Object.prototype.hasOwnProperty.call(BUTTON_VARIANTS, variant)
        ? variant
        : 'default';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = `btn btn--${validVariant}`;
    button.dataset.variant = validVariant;
    button.textContent = label || BUTTON_VARIANTS[validVariant].label;
    button.disabled = Boolean(disabled);

    if (typeof onClick === 'function') {
        button.addEventListener('click', (event) => onClick(event, validVariant));
    }

    return button;
}

document.addEventListener('DOMContentLoaded', () => {
    const showcase = document.getElementById('buttonShowcase');
    const statusPanel = document.getElementById('statusPanel');
    const statusText = document.getElementById('statusText');

    if (!showcase) {
        return;
    }

    const clickCounts = {
        default: 0,
        outline: 0,
        ghost: 0,
        error: 0
    };

    Object.entries(BUTTON_VARIANTS).forEach(([variant, config]) => {
        const card = document.createElement('div');
        card.className = 'variant-item';

        const meta = document.createElement('div');
        meta.className = 'variant-meta';

        const badge = document.createElement('span');
        badge.className = 'variant-name';
        badge.textContent = variant;

        const desc = document.createElement('span');
        desc.className = 'variant-desc';
        desc.textContent = config.description;

        meta.append(badge, desc);

        const button = createButton({
            variant,
            label: config.label,
            onClick: (_event, selectedVariant) => {
                clickCounts[selectedVariant] += 1;
                if (statusPanel && statusText) {
                    statusPanel.dataset.variant = selectedVariant;
                    statusText.textContent =
                        `คลิกปุ่ม "${selectedVariant}" (${config.description}) — กดไปแล้ว ${clickCounts[selectedVariant]} ครั้ง`;
                }
            }
        });

        card.append(meta, button);
        showcase.appendChild(card);
    });
});
