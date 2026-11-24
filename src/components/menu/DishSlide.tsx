"use client";

import { memo } from "react";
import Image from "next/image";
import type { Dish } from "@/catalog/types";
import { isPatternImage } from "@/catalog/images";
import { brandVoice } from "@/brands/brands";
import { useMenu } from "@/catalog/context";
import { useLocale } from "@/i18n/locale";
import { dishDescription, pickName, sectionName } from "@/i18n/localize";
import { formatQar } from "@/lib/money";
import { PriceShown, priceSpoken } from "./PriceShown";

type Props = {
  dish: Dish;
  active?: boolean;
  eager?: boolean;
  marked?: boolean;
  inert?: boolean;
  onOpen: (dish: Dish) => void;
};

export const DishSlide = memo(function DishSlide({
  dish,
  active = false,
  eager = false,
  marked = false,
  inert = false,
  onOpen,
}: Props) {
  const { lang, t } = useLocale();
  const menu = useMenu();
  const title = pickName(dish, lang);
  const description = dishDescription(dish, lang);
  const patterned = isPatternImage(dish.image);
  const showPhoto = eager || patterned;
  const spoken = priceSpoken(dish.priceQar, (n) => formatQar(n, lang, menu.settings), t.optionsInStore);
  const voice = brandVoice(menu.brandId, lang);

  return (
    <article
      className={`slide${active ? " is-active" : ""}${eager ? " is-near" : ""}`}
      id={marked ? `dish-${dish.id}` : undefined}
      data-section={dish.section}
      inert={inert}
      aria-label={`${title}, ${spoken}. ${t.tapForDetails}`}
    >
      <button
        type="button"
        className="slide-hit"
        onClick={() => onOpen(dish)}
        aria-label={t.openDetails(title)}
      >
        {patterned ? (
          <div
            className="dish-photo dish-photo-pattern"
            style={{ backgroundImage: `url(${dish.image})` }}
            aria-hidden="true"
          />
        ) : showPhoto ? (
          <Image
            src={dish.image}
            alt=""
            fill
            sizes="(max-width: 430px) 100vw, 430px"
            preload={active}
            loading="eager"
            unoptimized
            draggable={false}
            className="dish-photo"
          />
        ) : (
          <div className="dish-photo-ph" aria-hidden="true" />
        )}
        <div className="scrim" />
        <div className="slide-copy">
          <p className="section-label">{sectionName(dish.section, lang, menu.categories)}</p>
          <div className="title-row">
            <h2 className="dish-name slide-name">{title}</h2>
            <p className="dish-price">
              <PriceShown
                priceQar={dish.priceQar}
                format={(n) => formatQar(n, lang, menu.settings)}
                optionsLabel={t.optionsInStore}
              />
            </p>
          </div>
          {description ? <p className="dish-desc dish-desc-feed">{description}</p> : null}
          <span className="slide-cta">{voice.add}</span>
        </div>
      </button>
    </article>
  );
});
