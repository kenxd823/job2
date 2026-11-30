const BUTTON_VARIANTS = {
    default: {
        label: 'Default Button',
        description: 'ปุ่มสีทึบ '
    },
    outline: {
        label: 'Outline Button',
        description: 'ปุ่มมีเส้นขอบ '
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

/**
 * เปลี่ยนอัตลักษณ์ของ Button Component ที่มีอยู่
 */
function setButtonVariant(button, variant) {
    const validVariant = Object.prototype.hasOwnProperty.call(BUTTON_VARIANTS, variant)
        ? variant
        : 'default';

    button.className = `btn btn--${validVariant}`;
    button.dataset.variant = validVariant;
    button.textContent = BUTTON_VARIANTS[validVariant].label;
}

document.addEventListener('DOMContentLoaded', () => {
    const showcase = document.getElementById('buttonShowcase');
    const previewPanel = document.getElementById('previewPanel');

    if (!showcase || !previewPanel) {
        return;
    }

    // สร้างปุ่มตัวอย่างเริ่มต้นเป็นปุ่มปกติ (default)
    const previewButton = createButton({
        variant: 'default',
        label: 'Button'
    });
    previewPanel.appendChild(previewButton);

    const variantCards = new Map();

    function selectVariant(selectedVariant) {
        setButtonVariant(previewButton, selectedVariant);
        variantCards.forEach((card, variant) => {
            card.classList.toggle('is-active', variant === selectedVariant);
        });
    }

    Object.entries(BUTTON_VARIANTS).forEach(([variant, config]) => {
        const card = document.createElement('div');
        card.className = 'variant-item';
        card.dataset.variant = variant;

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
            onClick: (_event, selectedVariant) => selectVariant(selectedVariant)
        });

        card.append(meta, button);
        showcase.appendChild(card);
        variantCards.set(variant, card);
    });
});
