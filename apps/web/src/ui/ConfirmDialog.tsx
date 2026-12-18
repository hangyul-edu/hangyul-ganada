import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from './Button';
import { Modal } from './Modal';
import styles from './ConfirmDialog.module.css';

export interface ConfirmDialogProps {
  open: boolean;
  /** The question, as a question. */
  title: string;
  /** One or two lines under it, where the question needs them. */
  body?: string;
  /** The answer that does the thing. */
  confirmLabel: string;
  /** The answer that does not. */
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  /** Test hooks, so a spec can name the two answers apart. */
  confirmTestId?: string;
  cancelTestId?: string;
}

/**
 * "Are you sure?", in the product's own visual language.
 *
 * ## Why this exists as a component
 *
 * There were two of these — leaving the app, and erasing everything a learner
 * has done — and each assembled its own buttons in its own order out of the
 * generic `Modal`. One stacked them, one put them in a row. A learner meets a
 * confirmation perhaps twice in the life of the app and should not have to read
 * the layout afresh each time, and a dialog that looks improvised is a bad
 * place to be asked whether to delete something.
 *
 * So the shape is one component. What a caller supplies is the question and the
 * two answers; where they go, how large they are and which is which is settled
 * here, once.
 *
 * ## Which dialogs belong here, and which do not
 *
 * Only the ones that ask a yes/no question about an action. The session
 * celebration is a different thing wearing a similar frame — it announces
 * rather than asks — and *Report a problem* is a menu in a bottom sheet. Both
 * keep their own treatment, because making three unlike things share a
 * component is how a design system starts describing nothing.
 *
 * ## The two answers are equals
 *
 * Side by side, the same width, filled in different colours: grey for the
 * answer that changes nothing, orange for the one that acts. Not a loud button
 * and a faint one — the quiet answer is a real answer, and on the exit dialog
 * it is the one most people want. Cancel reads first, which puts the
 * consequential answer where a right thumb has to travel to reach it.
 */
export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  confirmTestId,
  cancelTestId,
}: ConfirmDialogProps) {
  const { t } = useTranslation('common');
  const answersRef = useRef<HTMLDivElement>(null);
  const stacked = useStackWhenLabelsWrap(answersRef, open, confirmLabel, cancelLabel);
  return (
    <Modal
      open={open}
      onClose={onCancel}
      variant="confirm"
      title={title}
      description={body}
      showClose={false}
      footer={
        /*
          No `fullWidth` on either answer.

          It was there under the old grid, where the track dictated the width
          and `width: 100%` merely filled it. In a flex row `width` becomes the
          flex basis, so each button claimed the whole line and the pair was
          stacked at every width in the product — including 430 px with two
          one-word labels. The row sizes them now; see the stylesheet.
        */
        <div ref={answersRef} className={styles.answers} data-stacked={stacked || undefined}>
          <Button variant="neutral" onClick={onCancel} data-testid={cancelTestId}>
            {cancelLabel}
          </Button>
          <Button onClick={onConfirm} data-testid={confirmTestId}>
            {confirmLabel}
          </Button>
        </div>
      }
    >
      {/*
        The dialog's whole content is its question, which `Modal` renders from
        `title` and `description`. This exists so a screen reader is told a
        decision is required before it reaches the two buttons.
      */}
      <span className="hg-sr-only">{t('a11y.confirmationRequired')}</span>
    </Modal>
  );
}

/**
 * Whether either answer would wrap if the two shared a line.
 *
 * ## Why this is measured and not left to flex-wrap
 *
 * The flex row in the stylesheet wraps a button onto its own line only when
 * the button cannot shrink below half the row — and a button's minimum is
 * its longest *unbreakable* run. Korean (and Japanese, Chinese, Thai) may break
 * between any two syllables, so that minimum is one syllable wide: both
 * answers always fit side by side, each folded into two ragged lines —
 * "레벨 1부터 / 시작하기" beside "레벨 테스트 / 하기" on the placement prompt.
 *
 * The question that decides the layout is whether a label fits on *one* line
 * in half the row, and only the label's unwrapped width answers it. So the
 * row is put briefly into a measuring state (every button `max-content`,
 * `nowrap`), read, and restored inside one layout effect — before paint, so
 * the measuring state is never seen. The row's own width does not depend on
 * the answer, which is what keeps this from oscillating.
 */
function useStackWhenLabelsWrap(
  ref: RefObject<HTMLDivElement | null>,
  open: boolean,
  ...labels: string[]
): boolean {
  const [stacked, setStacked] = useState(false);
  const key = labels.join('\u0000');
  useLayoutEffect(() => {
    const row = ref.current;
    if (!open || !row) return;
    const measure = () => {
      row.dataset.measuring = 'true';
      const widths = Array.from(row.children, (child) => child.getBoundingClientRect().width);
      delete row.dataset.measuring;
      const gap = Number.parseFloat(getComputedStyle(row).columnGap) || 0;
      const half = (row.clientWidth - gap) / 2;
      // A row with no width is not laid out (jsdom, a hidden tab): say nothing.
      if (half <= 0) return;
      setStacked(widths.some((width) => width > half + 0.5));
    };
    measure();
    let cancelled = false;
    void document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(row);
    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [ref, open, key]);
  return stacked;
}
