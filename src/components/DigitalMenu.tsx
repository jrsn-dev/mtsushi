"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Instagram, Minus, Plus, ShoppingBag } from "lucide-react";
import { categories, categoryAliases, formatPrice, menuNotes } from "./cardapio.js";
import { SushiCart } from "./SushiCart";

const storageKey = "mt-sushi-cart";
const itemNames = categories.flatMap(({ items }) => items.map(({ name }) => name));
const cartNames = new Map(itemNames.map((name) => [name.replace(/ \(\d+ peças\)$/, ""), name]));
cartNames.set("SUNOMONO ESPECIAL", "SUNOMONO (ESPECIAL)");
cartNames.set("SASHIMI DE SALMÃO", "SASHIMI (SALMÃO)");
cartNames.set("HOT ROLL MORANGO COM NUTELLA", "HOT ROLL MORANGO C/ NUTELLA");
type Cart = Record<string, number>;


export function DigitalMenu({ selected, whatsapp }: { selected: string; whatsapp: string }) {
  const slug = categoryAliases[selected as keyof typeof categoryAliases] ?? selected;
  const group = categories.find((entry) => entry.slug === slug) ?? categories[0];
  const items = group.items;
  const [cart, setCart] = useState<Cart>({});
  const [quantities, setQuantities] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [lastAdded, setLastAdded] = useState("");
  const categoryList = useRef<HTMLElement>(null);

  useEffect(() => {
    const list = categoryList.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !active) return;
    const left = active.offsetLeft;
    const right = left + active.offsetWidth;
    if (left < list.scrollLeft || right > list.scrollLeft + list.clientWidth) {
      list.scrollLeft = left - (list.clientWidth - active.offsetWidth) / 2;
    }
  }, [group.slug]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) ?? "{}") as Cart | null;
      const valid = Object.fromEntries(Object.entries(stored ?? {}).flatMap(([key, quantity]) => {
        const name = itemNames.includes(key) ? key : cartNames.get(key.toLocaleUpperCase("pt-BR"));
        return name && typeof quantity === "number" && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 99
          ? [[name, quantity]] : [];
      }));
      setCart(valid);
    } catch {
      // Local storage is optional; the cart remains usable in memory.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch {
      // Keep the cart in memory when browser storage is unavailable.
    }
  }, [cart, ready]);

  function change(name: string, delta: number) {
    setCart((current) => {
      const next = { ...current };
      const quantity = Math.max(0, Math.min(99, (current[name] ?? 0) + delta));
      if (quantity > 0) next[name] = quantity;
      else delete next[name];
      return next;
    });
  }

  function adjustQuantity(name: string, delta: number) {
    setQuantities((current) => ({
      ...current,
      [name]: Math.max(1, Math.min(99, (current[name] ?? 1) + delta)),
    }));
  }

  function addToCart(name: string) {
    const available = 99 - (cart[name] ?? 0);
    if (!ready || available <= 0) return;
    const amount = Math.min(available, quantities[name] ?? 1);
    change(name, amount);
    setQuantities((current) => ({ ...current, [name]: 1 }));
    setLastAdded(name);
  }

  return (
    <main className="catalog-page" id="catalogo">
      <header className="catalog-top">
        <nav className="catalog-nav" aria-label="Navegação principal">
          <a href="/"><ArrowLeft aria-hidden="true" /> Início</a>
          <a className="catalog-nav-current" href="#categorias">Cardápio</a>
          <a href="/#delivery">Entrega</a>
        </nav>
        <SushiCart cart={cart} change={change} whatsapp={whatsapp} />
      </header>

      <section className="catalog-hero" aria-labelledby="catalog-title">
        <div className="catalog-intro">
          <p className="catalog-eyebrow">MTSUSHI ARTE <span>—</span> 12 anos de história</p>
          <h1 id="catalog-title">Tradição que se sente.<br /><em>Arte</em> que se prova.</h1>
          <p className="catalog-lead">Mais que sushi, uma experiência japonesa autêntica, com ingredientes selecionados e preparo artesanal.</p>
        </div>
        <Image className="catalog-hero-photo" src="/assets/img/hero-sushi-platter.webp" alt=""
          width={1200} height={800} sizes="(max-width: 640px) 82vw, 40vw" preload />
      </section>

      <section className="catalog-category-section" id="categorias" aria-labelledby="catalog-categories-title">
        <h2 id="catalog-categories-title">Cardápio</h2>
        <nav className="catalog-categories" ref={categoryList} aria-label="Categorias do cardápio">
          {categories.map(({ slug: groupSlug, name }) => (
            <Link key={groupSlug} href={"/cardapio?categoria=" + groupSlug} scroll={false}
              className="catalog-category" aria-current={group.slug === groupSlug ? "page" : undefined}>
              <Image src={`/assets/img/categories/${groupSlug}.webp`} alt="" width={288} height={240}
                sizes="(max-width: 700px) 30vw, 16vw" />
              <span>{name}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </section>

      <section className="catalog-section" aria-labelledby="catalog-category">
        <div className="catalog-section-heading">
          <h2 id="catalog-category">{group.name}</h2>
          {group.slug === "sobremesas" && <p>Todas as sobremesas são fritas!</p>}
        </div>
        <div className="catalog-items">
          {items.map((item, index) => {
            const quantity = quantities[item.name] ?? 1;
            const inCart = cart[item.name] ?? 0;
            const available = 99 - inCart;
            return (
              <article id={`${group.slug}-${index + 1}`} className="catalog-item" key={item.name}
                aria-labelledby={`dish-${group.slug}-${index + 1}`}>
                <div className="catalog-item-photo">
                  <Image src={"/images/cardapio/" + item.image + ".webp"} alt={(item.recreated ? "Reconstituição de " : "") + item.name}
                    width={500} height={350} sizes="(max-width: 639px) 33vw, (max-width: 1199px) 44vw, 24vw" />
                </div>
                <div className="catalog-item-copy">
                  <h3 id={`dish-${group.slug}-${index + 1}`}>{item.name}</h3>
                  {item.detail && <p className="catalog-description">{item.detail}</p>}
                  {item.recreated && <small>Imagem ilustrativa</small>}
                  {item.portion && <p className="catalog-portion">{item.portion}</p>}
                  <strong className="catalog-price">{formatPrice(item.price)}</strong>
                </div>
                <div className="catalog-item-purchase">
                  <div className="catalog-quantity" aria-label={"Selecionar quantidade de " + item.name}>
                    <button type="button" onClick={() => adjustQuantity(item.name, -1)}
                      disabled={quantity <= 1 || !ready} aria-label={"Diminuir quantidade de " + item.name}><Minus aria-hidden="true" /></button>
                    <output aria-live="off">{quantity}</output>
                    <button className="catalog-quantity-plus" type="button" onClick={() => adjustQuantity(item.name, 1)}
                      disabled={quantity >= available || !ready} aria-label={"Aumentar quantidade de " + item.name}><Plus aria-hidden="true" /></button>
                  </div>
                  <button className="catalog-add" type="button" onClick={() => addToCart(item.name)}
                    disabled={!ready || available <= 0}>
                    <ShoppingBag aria-hidden="true" /> {available <= 0 ? "Limite atingido" : "Adicionar"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <footer className="catalog-footer">
        <div>{menuNotes.map((note) => <p key={note}>{note}</p>)}</div>
        <a href="https://www.instagram.com/mtsushiarte/" target="_blank" rel="noreferrer">
          <Instagram aria-hidden="true" /> Instagram <ArrowUpRight aria-hidden="true" />
        </a>
      </footer>
      <p className="visually-hidden" role="status">{lastAdded && (lastAdded + ": " + (cart[lastAdded] ?? 0) + " no pedido")}</p>
    </main>
  );
}
