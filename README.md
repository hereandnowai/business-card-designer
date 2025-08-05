# AI Business Card Designer by HERE AND NOW AI

![HERE AND NOW AI Business Card Designer](https://raw.githubusercontent.com/hereandnowai/images/main/project-banners/Business%20Card%20Designer.png)

Create stunning, professional business cards in seconds with the power of AI. This tool, developed by HERE AND NOW AI, leverages the Google Gemini API to generate unique logos and suggest beautiful design palettes, helping you craft the perfect business card with minimal effort.

**Live Demo:** [Link to your live application]

## ✨ Features

- **🤖 AI Logo Generation:** Instantly generate a minimalist, professional logo based on your company name.
- **🎨 AI Design Suggestions:** Get intelligent recommendations for layout, font, and color schemes that match your professional identity.
- **👁️ Live Preview:** See your business card design update in real-time as you make changes.
- **✏️ Full Customization:** Manually adjust every detail, including contact information, layout, fonts, and colors.
- **📱 Responsive Design:** A clean and intuitive interface that works beautifully on all devices.
- **🚀 Built with Modern Tech:** Crafted with React, TypeScript, and Tailwind CSS for a performant and maintainable codebase.

## 🛠️ Tech Stack

- **Frontend:** [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/)
- **AI/ML:** [Google Gemini API](https://ai.google.dev/)
  - `imagen-3.0-generate-002` for logo generation.
  - `gemini-2.5-flash` for design suggestions.

## ⚙️ How It Works

The application integrates with the Google Gemini API to provide its core AI features:

1.  **Logo Generation:** When you enter a company name and click "Generate Logo," the app sends a prompt to the `imagen-3.0-generate-002` model, requesting a minimalist, flat vector logo. The generated image is then displayed on the card.
2.  **Design Suggestion:** The "Suggest Design" feature sends the user's details (name, title, company) to the `gemini-2.5-flash` model. It's prompted to act as a graphic designer and return a JSON object containing a suggested layout (`left`, `center`, `right`), font style (`serif`, `sans`, `mono`), and a cohesive color scheme (`bg`, `text`, `accent`).

## 🚀 Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/hereandnowai/business-card-designer.git
    cd business-card-designer
    ```

2.  **Install dependencies:**
    This project uses an `importmap` in `index.html` for dependency management, so no package manager (like npm or yarn) is needed for the main libraries. If you add other dependencies that require a build step, you would set up a package manager here.

3.  **Set up environment variables:**
    The application is hardcoded to look for `process.env.API_KEY`. You will need to replace this with your actual API key directly in the `services/geminiService.ts` file or set up a build process (e.g., with Vite or Create React App) that supports `.env` files.

    For a simple setup without a build process, you can temporarily hardcode your key:
    
    In `services/geminiService.ts`, change:
    ```typescript
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    ```
    to:
    ```typescript
    const ai = new GoogleGenAI({ apiKey: "YOUR_GOOGLE_GEMINI_API_KEY" });
    ```
    > **Note:** This is not recommended for production. Always use environment variables for sensitive keys. You can get your key from the [Google AI Studio](https://aistudio.google.com/app/apikey).

4.  **Serve the project:**
    You can use a simple local server to run the `index.html` file. If you have Python installed:
    ```bash
    python -m http.server
    ```
    Or use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension for VS Code.

## 📂 Project Structure

The codebase is organized to be clean and maintainable:

```
/
├── components/       # Reusable React components (Controls, Preview, Header, etc.)
├── services/         # API logic (geminiService.ts)
├── App.tsx           # Main application component
├── index.html        # Main HTML file with importmap
├── index.tsx         # React entry point
├── metadata.json     # App metadata
├── types.ts          # TypeScript type definitions
└── README.md         # You are here!
```

## 🤝 Contributing

Contributions are welcome! If you have ideas for improvements or find a bug, please feel free to:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/your-feature-name`).
3.  Make your changes.
4.  Commit your changes (`git commit -m 'Add some amazing feature'`).
5.  Push to the branch (`git push origin feature/your-feature-name`).
6.  Open a Pull Request.

## 📄 License

This project is licensed under the MIT License.
