"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { formatPrice, prices } from "./cardapio.js";
import { districtFees } from "../lib/delivery";
import "./SushiCart.css";

const steps = ["Sacola", "Entrega", "Pagamento", "Revisão"] as const;
const paymentOptions = ["Pix", "Cartão na entrega", "Dinheiro na entrega"] as const;
type Payment = (typeof paymentOptions)[number];
type Delivery = {
  name: string;
  address: string;
  number: string;
  district: string;
  otherDistrict: string;
  notes: string;
};

const initialDelivery: Delivery = { name: "", address: "", number: "", district: "", otherDistrict: "", notes: "" };
const deliveryFields = [
  { name: "name", label: "Seu nome", autoComplete: "name", maxLength: 100 },
  { name: "address", label: "Rua ou avenida", autoComplete: "address-line1", maxLength: 120 },
  { name: "number", label: "Número", autoComplete: "off", maxLength: 20 },
] as const;

export function SushiCart({ cart, change, whatsapp }: {
  cart: Record<string, number>;
  change: (name: string, delta: number) => void;
  whatsapp: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const launchButton = useRef<HTMLButtonElement>(null);
  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState(initialDelivery);
  const [payment, setPayment] = useState<Payment | "">("");
  const [needsChange, setNeedsChange] = useState(false);
  const [cash, setCash] = useState("");
  const [feedback, setFeedback] = useState("");
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  const subtotal = entries.reduce((total, [name, quantity]) => total + (prices.get(name) ?? 0) * quantity, 0);
  const manualDistrict = delivery.district === "other";
  const districtName = manualDistrict ? delivery.otherDistrict.trim() : delivery.district;
  const fee = districtFees.get(delivery.district);
  const total = fee == null ? null : subtotal + fee;
  const feeLabel = fee == null ? "a confirmar com a loja" : formatPrice(fee);
  const totalLabel = total == null ? "a confirmar com o frete" : formatPrice(total);
  const count = entries.reduce((total, [, quantity]) => total + quantity, 0);

  useEffect(() => {
    if (dialog.current?.open) heading.current?.focus();
  }, [step]);

  function goTo(next: number) {
    setFeedback("");
    setStep(next);
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step >= steps.length - 1) return;
    if (step === 1 && (!districtName || deliveryFields.some(({ name }) => !delivery[name].trim()))) {
      setFeedback("Preencha todos os dados obrigatórios da entrega.");
      return;
    }
    if (step === 2 && !payment) {
      setFeedback("Selecione a forma de pagamento.");
      return;
    }
    if (step === 2 && payment === "Dinheiro na entrega" && needsChange && !(Number(cash.replace(",", ".")) >= (total ?? subtotal) / 100)) {
      setFeedback(`O valor para troco deve ser de pelo menos ${formatPrice(total ?? subtotal)}.`);
      return;
    }
    goTo(step + 1);
  }

  function changeQuantity(name: string, delta: number) {
    if (count === 1 && delta === -1) heading.current?.focus();
    change(name, delta);
  }

  const formattedCash = Number(cash.replace(",", ".")).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const summary = [
    "*NOVO PEDIDO — MT SUSHI ARTE*",
    "",
    "*ITENS DO PEDIDO*",
    ...entries.map(([item, quantity], index) =>
      `${index + 1}. ${quantity}x ${item}\n   ${formatPrice(prices.get(item) ?? 0)} cada · ${formatPrice((prices.get(item) ?? 0) * quantity)}`
    ),
    "",
    `*Quantidade total:* ${count} ${count === 1 ? "item" : "itens"}`,
    `*Subtotal dos produtos:* ${formatPrice(subtotal)}`,
    `*Taxa de entrega:* ${feeLabel}`,
    `*Total do pedido:* ${totalLabel}`,
    "",
    "*DADOS DA ENTREGA*",
    `*Nome:* ${delivery.name.trim()}`,
    `*Endereço:* ${delivery.address.trim()}, ${delivery.number.trim()}`,
    `*Bairro:* ${districtName}`,
    "*Cidade:* Jacarezinho - PR",
    `*Observações:* ${delivery.notes.trim() || "Nenhuma"}`,
    "",
    "*PAGAMENTO*",
    `*Forma:* ${payment}`,
    ...(payment === "Dinheiro na entrega" ? [needsChange ? `*Troco para:* ${formattedCash}` : "*Troco:* não necessário"] : []),
    "",
    "Olá! Gostaria de confirmar este pedido. Por favor, informem a disponibilidade e o prazo de entrega. Obrigado!",
  ].join("\n");
  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(summary)}`;

  return (
    <>
      <button ref={launchButton} className="catalog-cart-launch" type="button" aria-haspopup="dialog"
        aria-label={`Abrir carrinho com ${count} ${count === 1 ? "item" : "itens"}`} onClick={() => {
        goTo(0);
        dialog.current?.showModal();
        heading.current?.focus();
      }}>
        <ShoppingBag aria-hidden="true" />
        {count > 0 && <span className="catalog-cart-count" aria-hidden="true">{count}</span>}
      </button>
      {count > 0 && <button className="catalog-cart-bar" type="button" aria-haspopup="dialog" onClick={() => {
        goTo(0);
        dialog.current?.showModal();
        heading.current?.focus();
      }}>
        <span className="catalog-cart-bar-label"><ShoppingBag aria-hidden="true" /> Ver carrinho</span>
        <span className="catalog-cart-bar-count">{count} {count === 1 ? "item" : "itens"}</span>
        <strong>{formatPrice(subtotal)}</strong>
        <ArrowRight aria-hidden="true" />
      </button>}
      <dialog ref={dialog} className="checkout" aria-labelledby="order-title" data-lenis-prevent
        onClose={() => { if (count === 0) launchButton.current?.focus(); }}>
        <header className="checkout-heading">
          <h2 id="order-title" ref={heading} tabIndex={-1}>{steps[step]}</h2>
          <button className="button button-outline checkout-icon" type="button" aria-label="Fechar pedido"
            onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        </header>

        {count > 0 && (
          <ol className="checkout-steps" aria-label="Etapas do pedido">
            {steps.map((label, index) => (
              <li key={label} aria-current={step === index ? "step" : undefined}>{index + 1}. {label}</li>
            ))}
          </ol>
        )}

        {count === 0 ? (
          <div className="checkout-step">
            <p>Adicione itens do cardápio para montar seu pedido.</p>
            <button className="button button-red" type="button" onClick={() => dialog.current?.close()}>Voltar ao cardápio</button>
          </div>
        ) : (
          <form className="checkout-step" onSubmit={advance}>
            {step === 0 && (
              <>
                <ul className="checkout-items">
                  {entries.map(([name, quantity]) => (
                    <li key={name}>
                      <div><strong>{name}</strong><p>{formatPrice((prices.get(name) ?? 0) * quantity)}</p></div>
                      <div className="checkout-quantity">
                        <button className="button button-outline checkout-icon" type="button" aria-label={`Remover uma unidade de ${name}`}
                          onClick={() => changeQuantity(name, -1)}><Minus aria-hidden="true" /></button>
                        <span aria-label={`Quantidade: ${quantity}`}>{quantity}</span>
                        <button className="button button-outline checkout-icon" type="button" aria-label={`Adicionar uma unidade de ${name}`}
                          onClick={() => changeQuantity(name, 1)}><Plus aria-hidden="true" /></button>
                      </div>
                    </li>
                  ))}
                </ul>
                <p><strong>Subtotal dos itens: {formatPrice(subtotal)}</strong>. Frete à parte.</p>
              </>
            )}
            {step === 1 && (
              <>
                <div className="checkout-delivery-fields">
                  {deliveryFields.map(({ name, label, autoComplete, maxLength }) => (
                    <label key={name} data-field={name}>{label}
                      <input name={name} autoComplete={autoComplete} required maxLength={maxLength} value={delivery[name]}
                        onChange={(event) => setDelivery({ ...delivery, [name]: event.target.value })} />
                    </label>
                  ))}
                  <label>Bairro de Jacarezinho (PR)
                    <select name="district" autoComplete="address-level3" required value={delivery.district}
                      onChange={(event) => setDelivery({ ...delivery, district: event.target.value })}>
                      <option value="">Selecione o bairro</option>
                      {Array.from(districtFees, ([name, amount]) => (
                        <option key={name} value={name}>{name}{amount != null && ` — ${formatPrice(amount)}`}</option>
                      ))}
                      <option value="other">Meu bairro não está na lista</option>
                    </select>
                  </label>
                  {manualDistrict && <label>Nome do bairro
                    <input name="otherDistrict" required maxLength={80} value={delivery.otherDistrict}
                      onChange={(event) => setDelivery({ ...delivery, otherDistrict: event.target.value })} />
                  </label>}
                </div>
                <label>Complemento e observações (opcional)
                  <textarea name="notes" rows={2} maxLength={240} value={delivery.notes}
                    onChange={(event) => setDelivery({ ...delivery, notes: event.target.value })} />
                </label>

              </>
            )}
            {step === 2 && (
              <>
                <dl className="checkout-payment-summary">
                  <div><dt>Valor dos produtos</dt><dd>{formatPrice(subtotal)}</dd></div>
                  <div><dt>Frete</dt><dd>{feeLabel}</dd></div>
                  <div><dt>Total do pedido</dt><dd>{totalLabel}</dd></div>
                </dl>
                <fieldset className="checkout-payment">
                  <legend>Forma de pagamento preferida</legend>
                  {paymentOptions.map((option) => (
                    <label className="checkout-choice" key={option}>
                      <input type="radio" name="payment" value={option} checked={payment === option} required
                        onChange={() => { setPayment(option); setFeedback(""); }} />
                      {option}
                    </label>
                  ))}
                </fieldset>
                {payment === "Pix" && (
                  <p>Após pagar por Pix, envie o comprovante na conversa do pedido no WhatsApp da loja.</p>
                )}
                {payment === "Dinheiro na entrega" && (
                  <div className="checkout-cash">
                    <label className="checkout-choice">
                      <input type="checkbox" checked={needsChange} onChange={(event) => {
                        setNeedsChange(event.target.checked);
                        setFeedback("");
                      }} /> Preciso de troco
                    </label>
                    {needsChange && (
                      <label>Troco para quanto?
                        <input type="text" name="cash" inputMode="decimal" required maxLength={12} value={cash}
                          placeholder="Ex. 100,00" pattern="[0-9]+([,.][0-9]{1,2})?"
                          onChange={(event) => setCash(event.target.value)} />
                      </label>
                    )}
                  </div>
                )}

              </>
            )}
            {step === 1 && delivery.district && (
              <p aria-live="polite">Frete: {feeLabel}. {total != null && <strong>Total: {formatPrice(total)}</strong>}</p>
            )}
            {step === 3 && (
              <>
                <label>Mensagem pronta para a MT Sushi Arte<textarea readOnly value={summary} rows={14} /></label>
                {payment === "Pix" && <p>Depois de pagar por Pix, envie o comprovante na conversa do pedido.</p>}
                <p>O WhatsApp abrirá com todos os itens, valores, endereço, observações e forma de pagamento preenchidos. Confira a mensagem e toque em Enviar.</p>
              </>
            )}

            <div className="checkout-actions">
              {step > 0 && <button className="button button-outline" type="button" onClick={() => goTo(step - 1)}>
                <ArrowLeft aria-hidden="true" /> Voltar
              </button>}
              {step < 3 && <button className="button button-red" type="submit">
                {["Continuar para entrega", "Continuar para pagamento", "Revisar pedido"][step]} <ArrowRight aria-hidden="true" />
              </button>}
              {step === 3 && (
                <a className="button button-red checkout-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" /> Enviar pedido completo pelo WhatsApp <ArrowRight aria-hidden="true" />
                </a>
              )}
            </div>
            <p role="status" className="checkout-feedback">{feedback}</p>
          </form>
        )}
      </dialog>
    </>
  );
}
