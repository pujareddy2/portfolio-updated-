const oM = [
    {
      id: 0,
      name: "Legal Guardian AI",
      description: "GenAI-powered Legal Analysis Engine for automated clause extraction and contract summarization.",
      image: "https://picsum.photos/seed/legal/600/400",
      tags: ["python", "fastapi", "gemini"],
      liveview: "https://legal-guardian-ai.vercel.app/",
      alt: "Legal Guardian AI",
    },
    {
      id: 1,
      name: "AyuCare",
      description:
        "Ayurvedic healthcare assistant with plant recognition and AI-powered remedies.",
      image: "https://picsum.photos/seed/ayurveda/600/400",
      tags: ["python", "openai", "fastapi", "firestore"],
      liveview: "https://pujareddy2.github.io/AyuCare/",
      alt: "AyuCare Project",
    },
    {
      id: 2,
      name: "Visual Pattern Classification",
      description: "ML comparison of KNN and SVM algorithms with interactive decision boundary visualization.",
      image: "https://picsum.photos/seed/pattern/600/400",
      tags: ["python", "ml", "scikit", "streamlit"],
      liveview: "https://visual-pattern-classifier.streamlit.app/",
      alt: "ML Pattern Classification",
    },
    {
      id: 3,
      name: "RepoinTel",
      description: "Agentic AI platform for GitHub repository intelligence and automated codebase analysis.",
      image: "https://picsum.photos/seed/github/600/400",
      tags: ["python", "gemini", "openai"],
      liveview: "https://github.com/pujareddy2/ai-repository-agent.git",
      alt: "RepoinTel GitHub Tool",
    },
    {
      id: 4,
      name: "AI Notion Assistant",
      description: "Gemini AI-powered tool for automated workspace management and document restructuring.",
      image: "https://picsum.photos/seed/notion/600/400",
      tags: ["javascript", "gemini", "react"],
      liveview: "https://github.com/pujareddy2",
      alt: "AI Notion Assistant",
    },
    {
      id: 5,
      name: "Airbnb Price Prediction",
      description: "Regression ML model predicting listing prices with detailed feature engineering pipeline.",
      image: "https://picsum.photos/seed/airbnb/600/400",
      tags: ["python", "ml", "scikit"],
      liveview: "https://github.com/pujareddy2",
      alt: "Airbnb Prediction Model",
    },
    {
      id: 6,
      name: "ProductHub",
      description: "Full-stack property management system with dynamic CRUD operations.",
      image: "https://picsum.photos/seed/ecommerce/600/400",
      tags: ["react", "flask", "mongodb"],
      liveview: "https://github.com/pujareddy2",
      alt: "ProductHub Full Stack",
    },
  ];
  
  class lM {
    constructor() {
      he(this, "domElements", {
        renderContainer: document.getElementById("work-render-container"),
      });
      (this.experience = new ye()),
        (this.sounds = this.experience.sounds),
        (this.items = oM),
        (this.tags = aM),
        this.renderItems();
    }
  
    renderItems() {
      this.items.forEach((e) => {
        this.domElements.renderContainer.insertAdjacentHTML(
          "beforeend",
          `
              <div id="work-item-${e.id}" class="work-item-container column">
                  <img class="work-item-image" src="${e.image}" alt="${
            e.alt
          }" height="300" width="334"/>
                  <div class="work-item-content-container">
                      <h3>${e.name}</h3>
                      <div class="work-item-tag-container row">
                          ${this.renderTags(e.tags)}
                      </div>
                      <span>${e.description}</span>
                  </div>
                  <div class="work-item-button-container row">
                      ${this.renderButtons(e)}
                  </div>
                  ${e.bannerIcons ? this.renderBanner(e) : ""}
              </div>
              `
        ),
          this.addEventListenersToCard(e);
      });
    }
  
    renderBanner(e) {
      let t = "";
      return (
        (t = `
              <div class="work-banner-container row center">
                  ${e.bannerIcons.map(
                    (n) =>
                      `<img src="${n.src}" alt="${n.alt}" height="64" width="64"/>`
                  )}
                  <span>Website Of<br>The Day</span>
              </div>
          `),
        t
      );
    }
  
    renderButtons(e) {
      // Only the Live View button will be rendered if available
      let t = "";
      if (e.liveview) {
        t = `
          <div id="work-item-orange-button-${e.id}" class="work-item-orange-button small-button center orange-hover" style="width: 100%; margin: 0;">
              Live View
          </div>`;
      } else {
        t = `
          <div id="work-item-gray-button-${e.id}" class="work-item-gray-button center" style="width: 100%; background: #a7adb8; cursor: unset;">
              Work in progress
          </div>`;
      }
      return t;
    }
  
    renderTags(e) {
      let t = "";
      for (let n = 0; n < e.length; n++) t += this.tags[e[n]];
      return t;
    }
  
    addEventListenersToCard(e) {
      const t = document.getElementById("work-item-" + e.id);
      t.addEventListener("click", () => {
        t.classList.contains("work-inactive-item-container") &&
          document
            .getElementById("work-item-0")
            .classList.contains("work-item-container-transition") &&
          ((this.experience.ui.work.cards.currentItemIndex = -e.id + 4),
          this.experience.ui.work.cards.updatePositions(),
          this.sounds.play("buttonClick"));
      });
  
      if (e.liveview) {
        document
          .getElementById("work-item-orange-button-" + e.id)
          .addEventListener("click", () => {
            window.open(e.liveview, "_blank").focus();
          });
      }
    }
  }
  