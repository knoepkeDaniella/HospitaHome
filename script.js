const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const forms = document.querySelectorAll("[data-form]");
const helper = document.querySelector("[data-helper]");

if (header) {
  const syncHeader = () => {
    const isScrolled = window.scrollY > 20;
    header.classList.toggle("shadow-lg", isScrolled);
    header.classList.toggle("shadow-black/20", isScrolled);
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader);
}

if (nav && navToggle) {
  navToggle.addEventListener("click", () => {
    const isHidden = nav.classList.toggle("hidden");
    navToggle.setAttribute("aria-expanded", String(!isHidden));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      nav.classList.add("hidden");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const recommendations = {
  recuperacao: {
    title: "Cama hospitalar manual ou motorizada",
    text: "Indicada para pós-operatório, repouso prolongado e cuidado domiciliar com mais segurança.",
  },
  mobilidade: {
    title: "Cadeira de rodas ou andador",
    text: "Ajuda no deslocamento, transferências e rotina de pacientes com mobilidade reduzida.",
  },
  banho: {
    title: "Cadeira de banho",
    text: "Mais estabilidade e segurança para higiene assistida e uso sobre vaso sanitário.",
  },
  conforto: {
    title: "Poltrona reclinável premium",
    text: "Boa opção para descanso, acompanhante, pós-operatório, massagem, balanço e aquecimento.",
  },
};

if (helper) {
  const result = helper.querySelector("[data-helper-result]");
  const buttons = helper.querySelectorAll("[data-helper-option]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const recommendation = recommendations[button.dataset.helperOption];
      if (!recommendation || !result) return;
      buttons.forEach((item) =>
        item.classList.remove("border-emerald-500", "bg-emerald-100"),
      );
      button.classList.add("border-emerald-500", "bg-emerald-100");

      result.innerHTML = `
        <span class="text-xs font-black uppercase text-emerald-700">Recomendação inicial</span>
        <p class="mt-2 text-lg font-black text-slate-950">${recommendation.title}</p>
        <p class="mt-1 text-slate-600">${recommendation.text}</p>
      `;
    });
  });
}

const customSelects = document.querySelectorAll("[data-custom-select]");
customSelects.forEach((select) => {
  const button = select.querySelector("[data-select-button]");
  const menu = select.querySelector("[data-select-menu]");
  const label = select.querySelector("[data-select-label]");
  const input = select.querySelector("[data-select-input]");
  const options = select.querySelectorAll("[data-select-option]");

  if (!button || !menu || !label || !input) return;

  const close = () => {
    menu.classList.add("hidden");
    button.setAttribute("aria-expanded", "false");
  };

  button.addEventListener("click", () => {
    const willOpen = menu.classList.contains("hidden");
    customSelects.forEach((item) => {
      item.querySelector("[data-select-menu]")?.classList.add("hidden");
      item
        .querySelector("[data-select-button]")
        ?.setAttribute("aria-expanded", "false");
    });
    menu.classList.toggle("hidden", !willOpen);
    button.setAttribute("aria-expanded", String(willOpen));
  });

  const selectOption = (option) => {
    input.value = option.dataset.selectOption;
    label.textContent = option.dataset.selectOption;
    label.classList.add("text-white");
    options.forEach((item) =>
      item.classList.remove("bg-emerald-300", "text-[#06241f]"),
    );
    option.classList.add("bg-emerald-300", "text-[#06241f]");
    close();
  };

  options.forEach((option) => {
    option.addEventListener("click", () => {
      selectOption(option);
    });

    option.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      selectOption(option);
    });
  });

  document.addEventListener("click", (event) => {
    if (!select.contains(event.target)) close();
  });

  select.closest("form")?.addEventListener("reset", () => {
    input.value = "";
    label.textContent = "Selecione o equipamento";
    options.forEach((item) =>
      item.classList.remove("bg-emerald-300", "text-[#06241f]"),
    );
    close();
  });
});

forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const message = [
      "Olá, HospitaHome. Gostaria de solicitar orçamento.",
      `Nome: ${formData.get("name")}`,
      `WhatsApp: ${formData.get("phone")}`,
      `Produto: ${formData.get("service")}`,
      `Mensagem: ${formData.get("message") || "Não informado"}`,
    ].join("\n");

    const url = `https://wa.me/5542998066266?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});

const productSearch = document.querySelector("[data-product-search]");
const productCards = document.querySelectorAll("[data-product-card]");
const filterButtons = document.querySelectorAll("[data-filter]");
let activeFilter = "all";

const applyProductFilters = () => {
  const query = productSearch ? productSearch.value.trim().toLowerCase() : "";

  productCards.forEach((card) => {
    const category = card.dataset.category || "";
    const keywords =
      `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
    const matchesFilter = activeFilter === "all" || category === activeFilter;
    const matchesSearch = !query || keywords.includes(query);
    card.classList.toggle("hidden", !(matchesFilter && matchesSearch));
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      item.classList.toggle("bg-[#06241f]", item === button);
      item.classList.toggle("text-white", item === button);
      item.classList.toggle("bg-[#b7f7d0]", item !== button);
      item.classList.toggle("text-[#06241f]", item !== button);
    });
    applyProductFilters();
  });
});

if (productSearch) {
  productSearch.addEventListener("input", applyProductFilters);
}

const serviceFlowData = {
  agendou: {
    badge: "Agendou",
    title: "Envie sua necessidade pelo WhatsApp.",
    text: "Conte qual equipamento precisa, cidade, período de uso, peso aproximado e se há escadas ou dificuldade de acesso.",
    note: "O atendimento confirma a melhor opção para venda ou locação.",
  },
  recebeu: {
    badge: "Recebeu",
    title: "A equipe entrega e monta no local combinado.",
    text: "A HospitaHome alinha horário, acesso e instalação para deixar o equipamento pronto para uso com praticidade.",
    note: "Equipe própria especializada cuida da entrega e montagem.",
  },
  resolveu: {
    badge: "Resolveu",
    title: "Use com segurança com entrega combinada pelo WhatsApp.",
    text: "A entrega é organizada pelo WhatsApp conforme disponibilidade e condições de acesso.",
    note: "O processo fica simples do início ao fim, sem complicação.",
  },
};

const serviceFlow = document.querySelector("[data-service-flow]");
if (serviceFlow) {
  const buttons = serviceFlow.querySelectorAll("[data-flow-step]");
  const badge = serviceFlow.querySelector("[data-flow-badge]");
  const title = serviceFlow.querySelector("[data-flow-title]");
  const text = serviceFlow.querySelector("[data-flow-text]");
  const note = serviceFlow.querySelector("[data-flow-note]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const data = serviceFlowData[button.dataset.flowStep];
      if (!data) return;

      buttons.forEach((item) => {
        item.classList.remove(
          "border-emerald-300",
          "bg-[#06241f]",
          "ring-4",
          "ring-emerald-300",
        );
        item.classList.add("border-white/10", "bg-white/10");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.remove("border-white/10", "bg-white/10");
      button.classList.add(
        "border-emerald-300",
        "bg-[#06241f]",
        "ring-4",
        "ring-emerald-300",
      );
      button.setAttribute("aria-pressed", "true");
      badge.textContent = data.badge;
      title.textContent = data.title;
      text.textContent = data.text;
      note.textContent = data.note;
    });
  });
}

const homeChoiceData = {
  repouso: {
    tag: "Repouso",
    title: "Cama hospitalar manual ou motorizada",
    text: "Indicada para recuperação em casa, pós-operatório, posicionamento e cuidado diário com mais segurança.",
    image:
      "assets/products-display-ai/cama-hospitalar-motorizada-5-movimentos-articulada.png",
  },
  mobilidade: {
    tag: "Mobilidade",
    title: "Cadeira de rodas ou andador",
    text: "Para deslocamento, transferências e rotina de pacientes com mobilidade reduzida, com opções por capacidade.",
    image: "assets/products-display-ai/cadeira-rodas-100-120-130kg-tamanhos.png",
  },
  banho: {
    tag: "Banho seguro",
    title: "Cadeira de banho",
    text: "Mais estabilidade e segurança para higiene assistida, disponível em modelos até 85 kg e 100 kg.",
    image: "assets/products-display-ai/cadeira-banho-85-100kg.png",
  },
  conforto: {
    tag: "Conforto",
    title: "Poltrona reclinável premium",
    text: "Massagem, giro, balanço, aquecimento e porta-copos para descanso e conforto pós-operatório.",
    image: "assets/products-display-ai/poltrona-premium-preta-frente.png",
  },
};

const homeHelper = document.querySelector("[data-home-helper]");
if (homeHelper) {
  const buttons = homeHelper.querySelectorAll("[data-home-choice]");
  const image = homeHelper.querySelector("[data-home-choice-image]");
  const tag = homeHelper.querySelector("[data-home-choice-tag]");
  const title = homeHelper.querySelector("[data-home-choice-title]");
  const text = homeHelper.querySelector("[data-home-choice-text]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const data = homeChoiceData[button.dataset.homeChoice];
      if (!data) return;
      buttons.forEach((item) => {
        item.classList.remove("bg-[#073d34]", "bg-[#06241f]", "text-white");
        item.classList.add("bg-white/10", "text-white");
      });
      button.classList.add("bg-[#06241f]", "text-white");
      button.classList.remove("bg-white/10");
      image.src = data.image;
      tag.textContent = data.tag;
      title.textContent = data.title;
      text.textContent = data.text;
    });
  });
}

const showcaseData = {
  camas: {
    tag: "Repouso",
    title: "Camas hospitalares",
    text: "Modelos manuais e motorizados para recuperação em casa, posicionamento e cuidado diário.",
    image:
      "assets/products-display-ai/cama-hospitalar-manual-2-movimentos-com-colchao.png",
    specs: [
      "Manual 2 movimentos",
      "Motorizada 5 movimentos",
      "Instalação e colchão*",
    ],
  },
  cadeiras: {
    tag: "Mobilidade",
    title: "Cadeiras de rodas",
    text: "Opções por capacidade, incluindo modelos com elevação de pernas para pós-operatório.",
    image:
      "assets/products-display-ai/cadeira-rodas-elevacao-pernas-100-130kg.png",
    specs: ["100 kg", "120 kg", "130 kg"],
  },
  banho: {
    tag: "Banho seguro",
    title: "Cadeira de banho",
    text: "Mais estabilidade para higiene assistida, com modelos até 85 kg e 100 kg.",
    image: "assets/products-display-ai/cadeira-banho-85-100kg.png",
    specs: ["85 kg", "100 kg", "Higiene assistida"],
  },
  poltrona: {
    tag: "Conforto",
    title: "Poltrona reclinável premium",
    text: "Massagem, giro 360, balanço, aquecimento e porta-copos. Locação preta; venda em três cores.",
    image: "assets/products-display-ai/poltrona-premium-preta-frente.png",
    specs: ["Massagem", "Giro e balanço", "Venda e locação"],
  },
};

const showcasePanel = document.querySelector("[data-showcase-panel]");
if (showcasePanel) {
  const buttons = showcasePanel.querySelectorAll("[data-showcase-choice]");
  const image = showcasePanel.querySelector("[data-showcase-image]");
  const tag = showcasePanel.querySelector("[data-showcase-tag]");
  const title = showcasePanel.querySelector("[data-showcase-title]");
  const text = showcasePanel.querySelector("[data-showcase-text]");
  const specs = showcasePanel.querySelector("[data-showcase-specs]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const data = showcaseData[button.dataset.showcaseChoice];
      if (!data) return;
      image.src = data.image;
      tag.textContent = data.tag;
      title.textContent = data.title;
      text.textContent = data.text;
      specs.innerHTML = data.specs
        .map(
          (item) =>
            `<span class="rounded-full bg-emerald-200 px-4 py-2 text-[#06241f]">${item}</span>`,
        )
        .join("");
      buttons.forEach((item) => {
        item.classList.remove(
          "ring-4",
          "ring-emerald-300",
          "border-emerald-300",
          "bg-[#06241f]",
        );
        item.classList.add("border-white/10", "bg-white/10");
      });
      button.classList.remove("border-white/10", "bg-white/10");
      button.classList.add(
        "ring-4",
        "ring-emerald-300",
        "border-emerald-300",
        "bg-[#06241f]",
      );
    });
  });
}

const poltronaCard = document.querySelector("[data-poltrona-card]");
if (poltronaCard) {
  const image = poltronaCard.querySelector("[data-poltrona-image]");
  const colors = poltronaCard.querySelector("[data-poltrona-colors]");
  const note = poltronaCard.querySelector("[data-poltrona-note]");
  const modeButtons = poltronaCard.querySelectorAll("[data-poltrona-mode]");
  const colorButtons = poltronaCard.querySelectorAll("[data-poltrona-color]");
  const prevButton = poltronaCard.querySelector("[data-poltrona-prev]");
  const nextButton = poltronaCard.querySelector("[data-poltrona-next]");
  const dots = poltronaCard.querySelector("[data-poltrona-dots]");
  const viewLabel = poltronaCard.querySelector("[data-poltrona-view-label]");
  const counter = poltronaCard.querySelector("[data-poltrona-counter]");
  let currentColor = "preta";
  let currentIndex = 0;

  const viewOrder = ["frente", "aberta", "elevada", "detalhe"];
  const availableViews = {
    preta: ["frente", "aberta", "elevada", "detalhe"],
    bege: ["frente", "aberta", "elevada", "detalhe"],
    marrom: ["frente", "aberta", "elevada", "detalhe"],
  };
  const viewNames = {
    frente: "Frente",
    aberta: "Aberta",
    elevada: "Elevada",
    detalhe: "Detalhe",
  };

  const gallery = {
    preta: {
      frente: "assets/products-display-ai/poltrona-premium-preta-frente.png",
      aberta: "assets/products-display-ai/poltrona-premium-preta-aberta.png",
      elevada: "assets/products-display-ai/poltrona-premium-preta-elevada.png",
      detalhe: "assets/products-display-ai/poltrona-premium-preta-reclinada.png",
    },
    bege: {
      frente: "assets/products-display-ai/poltrona-premium-bege-frente.png",
      aberta: "assets/products-display-ai/poltrona-premium-bege-aberta.png",
      elevada: "assets/products-display-ai/poltrona-premium-bege-elevada.png",
      detalhe: "assets/products-display-ai/poltrona-premium-bege-detalhe.png",
    },
    marrom: {
      frente: "assets/products-display-ai/poltrona-premium-marrom-frente.png",
      aberta: "assets/products-display-ai/poltrona-premium-marrom-aberta.png",
      elevada: "assets/products-display-ai/poltrona-premium-marrom-elevada.png",
      detalhe: "assets/products-display-ai/poltrona-premium-marrom-detalhe.png",
    },
  };

  const getViews = () => availableViews[currentColor] || viewOrder;
  const getCurrentView = () => getViews()[currentIndex] || "frente";

  const updateDots = () => {
    if (!dots) return;
    dots.querySelectorAll("button").forEach((dot, index) => {
      dot.classList.toggle("w-8", index === currentIndex);
      dot.classList.toggle("w-2.5", index !== currentIndex);
      dot.classList.toggle("bg-[#86efac]", index === currentIndex);
      dot.classList.toggle("bg-white/30", index !== currentIndex);
      dot.setAttribute(
        "aria-current",
        index === currentIndex ? "true" : "false",
      );
    });
  };

  const updateImage = () => {
    const view = getCurrentView();
    image.src = gallery[currentColor][view] || gallery[currentColor].frente;
    image.alt = `Poltrona premium ${currentColor}, vista ${viewNames[view].toLowerCase()}`;
    if (viewLabel) viewLabel.textContent = viewNames[view];
    if (counter)
      counter.textContent = `${currentIndex + 1}/${getViews().length}`;
    if (prevButton)
      prevButton.classList.toggle("hidden", getViews().length <= 1);
    if (nextButton)
      nextButton.classList.toggle("hidden", getViews().length <= 1);
    updateDots();
  };

  const setActiveMode = (activeButton) => {
    modeButtons.forEach((item) =>
      item.classList.remove("ring-2", "ring-[#0a7d63]"),
    );
    activeButton.classList.add("ring-2", "ring-[#0a7d63]");
  };

  const setActiveColor = (activeButton) => {
    colorButtons.forEach((item) =>
      item.classList.remove("ring-2", "ring-[#0a7d63]"),
    );
    if (activeButton) activeButton.classList.add("ring-2", "ring-[#0a7d63]");
  };

  const renderDots = () => {
    if (!dots) return;
    const views = getViews();
    dots.classList.toggle("hidden", views.length <= 1);
    dots.innerHTML = views
      .map(
        (view, index) =>
          `<button class="h-2.5 rounded-full bg-white/30 transition-all" type="button" aria-label="Ver poltrona ${viewNames[view].toLowerCase()}" data-poltrona-dot="${index}"></button>`,
      )
      .join("");

    dots.querySelectorAll("[data-poltrona-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        currentIndex = Number(dot.dataset.poltronaDot);
        updateImage();
      });
    });
  };

  renderDots();

  prevButton?.addEventListener("click", () => {
    const views = getViews();
    currentIndex = (currentIndex - 1 + views.length) % views.length;
    updateImage();
  });

  nextButton?.addEventListener("click", () => {
    const views = getViews();
    currentIndex = (currentIndex + 1) % views.length;
    updateImage();
  });

  image.addEventListener("click", () => {
    const views = getViews();
    currentIndex = (currentIndex + 1) % views.length;
    updateImage();
  });

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isVenda = button.dataset.poltronaMode === "venda";
      colors.classList.toggle("hidden", !isVenda);
      colors.classList.toggle("grid", isVenda);
      currentColor = "preta";
      currentIndex = 0;
      note.textContent = isVenda
        ? "Venda em preta, bege e marrom. Escolha uma cor e navegue pelas imagens."
        : "Locação somente preta. Venda em 3 cores.";
      setActiveMode(button);
      setActiveColor(null);
      renderDots();
      updateImage();
    });
  });

  colorButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentColor = button.dataset.poltronaColor;
      currentIndex = 0;
      setActiveColor(button);
      renderDots();
      updateImage();
    });
  });

  updateImage();
}

// Tech interaction layer
const interactiveCards = document.querySelectorAll(
  "[data-product-card], [data-showcase-choice], [data-flow-step], [data-home-helper-options] button",
);
interactiveCards.forEach((card) => {
  card.classList.add("is-interactive-card");

  card.addEventListener("pointermove", (event) => {
    if (window.matchMedia("(max-width: 768px)").matches) return;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.setProperty("--tilt-x", `${y.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${x.toFixed(2)}deg`);
    card.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
  });

  card.addEventListener("pointerleave", () => {
    card.style.removeProperty("--tilt-x");
    card.style.removeProperty("--tilt-y");
    card.style.removeProperty("--glow-x");
    card.style.removeProperty("--glow-y");
  });
});

const revealItems = document.querySelectorAll(
  "main section, [data-product-card], footer > div > div",
);
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealItems.forEach((item) => {
    item.classList.add("reveal-on-scroll");
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const productGrid = document.querySelector("[data-product-grid]");
if (productGrid) {
  const carouselBar = document.createElement("div");
  carouselBar.className = "catalog-carousel-controls";
  carouselBar.innerHTML = `
    <button type="button" aria-label="Produtos anteriores" data-card-prev>&lt;</button>
    <span>Produtos</span>
    <button type="button" aria-label="Próximos produtos" data-card-next>&gt;</button>
  `;
  productGrid.before(carouselBar);

  const scrollCards = (direction) => {
    const amount = Math.min(productGrid.clientWidth * 0.86, 420);
    productGrid.scrollBy({ left: amount * direction, behavior: "smooth" });
  };

  carouselBar
    .querySelector("[data-card-prev]")
    .addEventListener("click", () => scrollCards(-1));
  carouselBar
    .querySelector("[data-card-next]")
    .addEventListener("click", () => scrollCards(1));
}

const flowSteps = document.querySelectorAll("[data-flow-step]");
let flowAutoIndex = 0;
if (flowSteps.length > 1) {
  window.setInterval(() => {
    if (
      document.hidden ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    flowAutoIndex = (flowAutoIndex + 1) % flowSteps.length;
    flowSteps[flowAutoIndex].click();
  }, 5200);
}

// Extra visible carousel and highlight layer
const highlightTerms = [
  "WhatsApp",
  "Grátis",
  "Entrega",
  "Instalação",
  "montagem",
  "sem custo",
  "locação",
  "venda",
];
document
  .querySelectorAll(
    "strong, h1, h2, h3, [data-flow-title], [data-showcase-specs] span, [data-product-card] span, .rounded-full",
  )
  .forEach((node) => {
    const text = (node.textContent || "").toLowerCase();
    if (highlightTerms.some((term) => text.includes(term.toLowerCase()))) {
      node.classList.add(
        node.matches("h1, h2, h3, [data-flow-title]")
          ? "important-word"
          : "important-highlight",
      );
    }
  });

if (productGrid && !document.querySelector(".carousel-dots")) {
  const productItems = Array.from(productGrid.children).filter((item) =>
    item.matches("[data-product-card], aside"),
  );
  const dots = document.createElement("div");
  dots.className = "carousel-dots";
  dots.setAttribute("aria-label", "Navegação do carrossel de produtos");

  productItems.forEach((item, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir para produto ${index + 1}`);
    dot.addEventListener("click", () =>
      item.scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      }),
    );
    dots.appendChild(dot);
  });

  productGrid.after(dots);

  const dotButtons = Array.from(dots.children);
  const setActiveProduct = () => {
    if (!productItems.length) return;
    const gridRect = productGrid.getBoundingClientRect();
    let activeIndex = 0;
    let activeDistance = Infinity;

    productItems.forEach((item, index) => {
      const itemRect = item.getBoundingClientRect();
      const distance = Math.abs(itemRect.left - gridRect.left);
      if (distance < activeDistance) {
        activeDistance = distance;
        activeIndex = index;
      }
    });

    productItems.forEach((item, index) =>
      item.classList.toggle("is-card-focus", index === activeIndex),
    );
    dotButtons.forEach((dot, index) =>
      dot.classList.toggle("is-active", index === activeIndex),
    );
  };

  productGrid.addEventListener(
    "scroll",
    () => window.requestAnimationFrame(setActiveProduct),
    { passive: true },
  );
  window.addEventListener("resize", setActiveProduct);
  setActiveProduct();
}

if (flowSteps.length) {
  const syncFlowHot = () => {
    flowSteps.forEach((step) => {
      const isActive =
        step.getAttribute("aria-pressed") === "true" ||
        step.classList.contains("ring-emerald-300");
      step.classList.toggle("is-flow-hot", isActive);
    });
  };

  flowSteps.forEach((step) =>
    step.addEventListener("click", () => window.setTimeout(syncFlowHot, 0)),
  );
  syncFlowHot();
}

// Benefits carousel controls
const benefitsCarousel = document.querySelector("[data-benefits-carousel]");
if (benefitsCarousel) {
  const benefitCards = Array.from(benefitsCarousel.children);
  const benefitPrev = document.querySelector("[data-benefit-prev]");
  const benefitNext = document.querySelector("[data-benefit-next]");

  const scrollBenefits = (direction) => {
    const card = benefitCards[0];
    const amount = card
      ? card.getBoundingClientRect().width + 16
      : benefitsCarousel.clientWidth * 0.8;
    benefitsCarousel.scrollBy({ left: amount * direction, behavior: "smooth" });
  };

  benefitPrev?.addEventListener("click", () => scrollBenefits(-1));
  benefitNext?.addEventListener("click", () => scrollBenefits(1));

  const syncBenefitActive = () => {
    const trackRect = benefitsCarousel.getBoundingClientRect();
    let activeIndex = 0;
    let activeDistance = Infinity;
    benefitCards.forEach((card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left - trackRect.left,
      );
      if (distance < activeDistance) {
        activeDistance = distance;
        activeIndex = index;
      }
    });
    benefitCards.forEach((card, index) =>
      card.classList.toggle("is-active", index === activeIndex),
    );
  };

  benefitsCarousel.addEventListener(
    "scroll",
    () => window.requestAnimationFrame(syncBenefitActive),
    { passive: true },
  );
  window.addEventListener("resize", syncBenefitActive);
  syncBenefitActive();
}

// Auto-running benefits carousel loop
if (benefitsCarousel && !benefitsCarousel.dataset.autoLoopReady) {
  benefitsCarousel.dataset.autoLoopReady = "true";
  const originalCards = Array.from(benefitsCarousel.children);
  originalCards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    benefitsCarousel.appendChild(clone);
  });

  let isPaused = false;
  let lastFrame = 0;
  const speed = 0.035;

  benefitsCarousel.addEventListener("mouseenter", () => {
    isPaused = true;
  });
  benefitsCarousel.addEventListener("mouseleave", () => {
    isPaused = false;
  });
  benefitsCarousel.addEventListener(
    "touchstart",
    () => {
      isPaused = true;
    },
    { passive: true },
  );
  benefitsCarousel.addEventListener(
    "touchend",
    () => {
      window.setTimeout(() => {
        isPaused = false;
      }, 1400);
    },
    { passive: true },
  );

  const autoScrollBenefits = (time) => {
    if (!lastFrame) lastFrame = time;
    const delta = time - lastFrame;
    lastFrame = time;

    if (
      !isPaused &&
      !document.hidden &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      benefitsCarousel.scrollLeft += delta * speed;
      const resetPoint = benefitsCarousel.scrollWidth / 2;
      if (benefitsCarousel.scrollLeft >= resetPoint) {
        benefitsCarousel.scrollLeft -= resetPoint;
      }
    }

    window.requestAnimationFrame(autoScrollBenefits);
  };

  window.requestAnimationFrame(autoScrollBenefits);
}

// Catalog staggered entrance reveal
const catalogRevealItems = document.querySelectorAll(
  "body:has([data-product-grid]) main section > div > .rounded-[2rem], body:has([data-product-grid]) [data-product-card], body:has([data-product-grid]) aside, body:has([data-product-grid]) form",
);
if (catalogRevealItems.length) {
  catalogRevealItems.forEach((item, index) => {
    item.classList.add("catalog-reveal");
    item.style.setProperty("--reveal-delay", `${Math.min(index * 70, 420)}ms`);
  });

  if ("IntersectionObserver" in window) {
    const catalogRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            catalogRevealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    catalogRevealItems.forEach((item) => catalogRevealObserver.observe(item));
  } else {
    catalogRevealItems.forEach((item) => item.classList.add("is-visible"));
  }
}

// Mobile-only interaction layer
(() => {
  const isSmallScreen = () => window.matchMedia("(max-width: 640px)").matches;

  const progress = document.createElement("div");
  progress.className = "mobile-scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  const syncProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    progress.style.setProperty("--progress", `${value * 100}%`);
  };

  window.addEventListener("scroll", syncProgress, { passive: true });
  window.addEventListener("resize", syncProgress);
  syncProgress();

  const floatingCta = document.createElement("a");
  floatingCta.className = "mobile-floating-whatsapp";
  floatingCta.href = "https://wa.me/5542998066266";
  floatingCta.target = "_blank";
  floatingCta.rel = "noreferrer";
  floatingCta.setAttribute("aria-label", "Chamar HospitaHome no WhatsApp");
  floatingCta.innerHTML =
    "<span>WhatsApp</span><strong>Pedir orientação</strong>";
  document.body.appendChild(floatingCta);

  const processGrid = document.querySelector(".process-card")?.parentElement;
  if (processGrid) {
    processGrid.classList.add("mobile-snap-row");
    processGrid.querySelectorAll(".process-card").forEach((card, index) => {
      card.setAttribute("tabindex", "0");
      card.style.setProperty("--mobile-card-index", index);
    });
  }

  const swipeTargets = [
    document.querySelector("[data-product-filters]"),
    document.querySelector("[data-benefits-carousel]"),
    processGrid,
  ].filter(Boolean);

  swipeTargets.forEach((target) => {
    target.classList.add("mobile-swipe-target");
    const hint = document.createElement("div");
    hint.className = "mobile-swipe-hint";
    hint.textContent = "Arraste para ver mais";
    target.before(hint);

    const hideHint = () => hint.classList.add("is-hidden");
    target.addEventListener("scroll", hideHint, { passive: true, once: true });
    target.addEventListener("touchstart", hideHint, {
      passive: true,
      once: true,
    });
  });

  document
    .querySelectorAll(
      "[data-home-choice], [data-showcase-choice], [data-product-card], .process-card, .benefit-card",
    )
    .forEach((item) => {
      item.addEventListener(
        "touchstart",
        () => {
          if (!isSmallScreen()) return;
          item.classList.add("mobile-touching");
        },
        { passive: true },
      );
      item.addEventListener(
        "touchend",
        () =>
          window.setTimeout(
            () => item.classList.remove("mobile-touching"),
            160,
          ),
        { passive: true },
      );
      item.addEventListener(
        "touchcancel",
        () => item.classList.remove("mobile-touching"),
        { passive: true },
      );
    });
})();
