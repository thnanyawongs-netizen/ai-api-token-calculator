# AI API 买前算 Design Notes

## Product Taste

This product should feel like a transparent money tool, not a token reseller and not a generic AI landing page.

The target user is a beginner who only understands "I charged 1 yuan, how many times can I use it?" The design must make them feel:

- This site is on my side.
- The math is understandable.
- The result is an estimate, not a fake guarantee.
- I know what to ask the merchant before paying.

## Reference Set

- Linear: precise hierarchy, compact product UI, restrained visual rhythm.
- Wise: clear money language, green trust cues, plain explanations for financial actions.
- Ramp: ledger-like layout, spend-management seriousness, strong numeric result areas.
- Apple: simple headline, generous whitespace, minimal color, clear primary links, product-first confidence.
- Apple Liquid Glass: translucent functional layers, clear hierarchy, content remains the focus.

## Visual Direction

- Aesthetic: "buyer-side ledger", "pre-purchase cost desk", "transparent bill".
- Avoid: AI-purple gradients, decorative blobs, crypto-style hype, reseller-style urgency, over-friendly cartooning.
- Shape: 8px radius maximum for cards and controls.
- Color: Apple-like neutral gray base, clean white surfaces, blue for actions, amber only for caution.
- Material: use Liquid Glass sparingly on navigation, hero explanations, calculator shell, and result panels. It should add depth, not blur the user's ability to read numbers.
- Typography: calm system sans; numeric results need strong weight and tabular number spacing.
- Layout: the calculator is the product. The first screen should show the user what to do, not sell the concept.

## Information Hierarchy

1. Brand promise: "不卖 API，只帮你算明白".
2. Beginner framing: "充值前先算清".
3. Three entry paths by user state.
4. Inputs and scenario selection.
5. Result as a buy-before ledger.
6. Token primer, formula, checklist, FAQ.

## Copy Rules

- First mention: Token（词元）.
- Explain technical terms in one sentence when they first appear.
- Do not imply the tool can prove merchant fraud.
- Do not say "精准预测", "保证", "官方价格大全".
- Prefer user language: 充值金额、能用几次、扣费明细、商家客服、价格表.

## UI Rules

- Dense but breathable, like a financial worksheet.
- Cards are for tools, results, and repeated questions only.
- Avoid nested cards where a simple divider works.
- Buttons should clearly express commands.
- Result area must remain visually distinct from educational content.
- Mobile flow should be linear: explain, choose path, fill numbers, calculate, read result.
