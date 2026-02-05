export default {
  async fetch(request, env, ctx) {
    return new Response(
      `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hello Cloudflare!</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
        }
        .container {
            text-align: center;
            padding: 2rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        }
        h1 {
            font-size: 3rem;
            margin: 0;
            animation: fadeIn 1s ease-in;
        }
        p {
            font-size: 1.2rem;
            margin-top: 1rem;
            opacity: 0.9;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Hello from Cloudflare Workers!</h1>
        <p>Your app is live and running on the edge</p>
        <p>⚡ Deployed with Cloudflare Workers</p>
        <p style="margin-top: 2rem; font-size: 1rem;">✨ Updated and redeployed! ✨</p>
        <p style="font-size: 0.9rem; opacity: 0.7;">Version 2.0</p>
    </div>
</body>
</html>`,
      {
        headers: {
          "content-type": "text/html;charset=UTF-8",
        },
      }
    );
  },
};
