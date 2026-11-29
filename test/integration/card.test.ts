import { describe, expect, it, vi } from "vitest";
import "../../src/index.js";
import { minsAgo } from "../toolkit/toolkit.js";

type Card = HTMLElement & {
  setConfig: (config: object) => void;
  hass: unknown;
  getCardSize: () => number;
};

const makeCard = () => document.createElement("ha-news-card") as Card;

const makeHass = (entityId: string, attributes = {}) => ({
  connection: { subscribeEvents: vi.fn().mockResolvedValue(() => {}) },
  states: { [entityId]: { attributes } },
});

const rssConfig = {
  source: { plugin: "rss", entities: [{ entity: "sensor.abc_feed", title: "ABC News" }] },
};

describe("card as Home Assistant sees it", () => {
  it("registers the element and its picker entry", () => {
    expect(customElements.get("ha-news-card")).toBeDefined();
    const entry = window.customCards?.find((c) => c.type === "ha-news-card");
    expect(entry?.name).toBe("News Card");
  });

  it("offers a stub config that renders without an error", () => {
    const card = makeCard();
    const Card = customElements.get("ha-news-card") as unknown as { getStubConfig(): object };
    card.setConfig(Card.getStubConfig());
    card.hass = makeHass("sensor.abc_feed", { entries: [] });
    expect(card.shadowRoot?.textContent).not.toContain("error");
  });

  it("rejects a config without a source", () => {
    expect(() => makeCard().setConfig({})).toThrow("source is required");
  });

  it("renders the headlines of a tracked feed", () => {
    const card = makeCard();
    card.setConfig(rssConfig);
    card.hass = makeHass("sensor.abc_feed", {
      entries: [{ title: "Headline 1", published: minsAgo(3) }],
    });
    expect(card.shadowRoot?.textContent).toContain("Headline 1");
  });

  it("estimates its height in grid rows from the config", () => {
    const card = makeCard();
    card.setConfig({ ...rssConfig, height: "500px" });
    expect(card.getCardSize()).toBe(10);
  });

  it("can be attached and detached", () => {
    const card = makeCard();
    card.setConfig(rssConfig);
    document.body.append(card);
    card.remove();
    expect(card.isConnected).toBe(false);
  });
});
