class ConfirmationModal {
    constructor() {
        this.element = null;
        this.onConfirm = null;
        this.onCancel = null;
        this.onExtra = null;
        this.render();
    }

    render() {
        if (this.element) return;

        this.element = document.createElement('div');
        this.element.className = 'modal-overlay hidden confirmation-modal-overlay';
        this.element.style.zIndex = '100000'; // Ensure it's on top of everything
        this.element.innerHTML = `
            <div class="confirmation-modal">
                <div class="modal-header">
                    <h3 class="modal-title" id="confirmationModalTitle">Confirm</h3>
                </div>
                <div class="modal-body">
                    <p id="confirmationModalMessage" class="confirmation-message"></p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" id="confirmationModalCancel">Cancel</button>
                    <button class="btn btn-primary" id="confirmationModalExtra" style="display: none;"></button>
                    <button class="btn btn-primary" id="confirmationModalConfirm">Confirm</button>
                </div>
            </div>
        `;

        document.body.appendChild(this.element);

        // Bind events
        const cancelBtn = this.element.querySelector('#confirmationModalCancel');
        const extraBtn = this.element.querySelector('#confirmationModalExtra');
        const confirmBtn = this.element.querySelector('#confirmationModalConfirm');
        const overlay = this.element;

        const closeModal = () => this.hide();
        cancelBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (this.onCancel) this.onCancel();
            this.hide();
        });

        confirmBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (this.onConfirm) this.onConfirm();
            this.hide();
        });

        extraBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (this.onExtra) this.onExtra();
            this.hide();
        });

        // Close on background click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                if (this.onCancel) this.onCancel();
                this.hide();
            }
        });

        // Handle Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.element.classList.contains('hidden')) {
                if (this.onCancel) this.onCancel();
                this.hide();
            }
        });
    }

    show(title, message, onConfirm, onCancel = null, confirmText = null, cancelText = null, type = 'primary', isInfo = false, extraButton = null) {
        if (!this.element) this.render();

        const titleEl = this.element.querySelector('#confirmationModalTitle');
        const messageEl = this.element.querySelector('#confirmationModalMessage');
        const confirmBtn = this.element.querySelector('#confirmationModalConfirm');
        const extraBtn = this.element.querySelector('#confirmationModalExtra');
        const cancelBtn = this.element.querySelector('#confirmationModalCancel');

        titleEl.textContent = title || 'Confirm';
        messageEl.innerHTML = message || 'Are you sure?';

        // Set button texts
        confirmBtn.textContent = confirmText || 'OK';
        cancelBtn.textContent = cancelText || 'Cancel';

        // Set button style
        confirmBtn.classList.remove('btn-primary', 'btn-danger', 'btn-warning');
        cancelBtn.classList.remove('btn-danger', 'btn-warning');

        if (type === 'danger' || (title && title.toLowerCase().includes('delete'))) {
            confirmBtn.classList.add('btn-danger');
            if (!confirmText) confirmBtn.textContent = 'Delete';
        } else if (type === 'warning') {
            confirmBtn.classList.add('btn-warning');
        } else {
            confirmBtn.classList.add('btn-primary');
        }

        // Check for specific "Don't Save" style (solid red cancel button)
        if (typeof cancelText === 'string' && cancelText.toUpperCase().includes("DON'T SAVE")) {
            cancelBtn.classList.add('btn-danger');
        }

        // Info mode: hide cancel button
        if (isInfo) {
            cancelBtn.style.display = 'none';
        } else {
            cancelBtn.style.display = 'block';
        }

        this.onConfirm = onConfirm;
        this.onCancel = onCancel;
        if (extraBtn) {
            if (extraButton && extraButton.text) {
                extraBtn.textContent = extraButton.text;
                extraBtn.className = extraButton.className || 'btn btn-primary';
                extraBtn.style.display = 'inline-block';
                this.onExtra = extraButton.onClick || null;
            } else {
                extraBtn.style.display = 'none';
                this.onExtra = null;
            }
        }

        this.element.classList.remove('hidden');

        // Focus confirm for ease of use? Or cancel for safety? 
        // Let's focus cancel for safety on destructive actions
        cancelBtn.focus();
    }

    hide() {
        if (this.element) {
            this.element.classList.add('hidden');
        }
        this.onConfirm = null;
        this.onCancel = null;
        this.onExtra = null;
        if (this.element) {
            const extraBtn = this.element.querySelector('#confirmationModalExtra');
            if (extraBtn) extraBtn.style.display = 'none';
        }
    }
}
