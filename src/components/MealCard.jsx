function MealCard({ meal }) {
  const ingredients = Array.from({ length: 20 }, (_, i) => ({
    name: meal[`strIngredient${i + 1}`],
    measure: meal[`strMeasure${i + 1}`],
  })).filter((item) => item.name && item.name.trim());

  const steps = meal.strInstructions
    .split(/\r?\n\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  const tags = meal.strTags ? meal.strTags.split(",") : [];
  return (
    <div
      key={meal.idMeal}
      style={{
        width: "100%",
        maxWidth: 900,
        margin: "30px auto",
        background: "#fff",
        borderRadius: 28,
        boxShadow: "0 24px 60px rgba(30,40,90,0.14)",
        overflow: "hidden",
        fontFamily: "Segoe UI, Roboto, Arial, sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* Hero image */}
      <div style={{ position: "relative", height: 360, background: "#f3f4f9" }}>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            padding: "80px 32px 26px",
            background:
              "linear-gradient(180deg, transparent, rgba(20,24,50,0.88))",
            color: "#fff",
          }}
        >
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <span
              style={{
                padding: "5px 14px",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                color: "#1f2540",
                background: "#ffd166",
                borderRadius: 999,
              }}
            >
              {meal.strCategory}
            </span>
            <span
              style={{
                padding: "5px 14px",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                background: "rgba(255,255,255,0.2)",
                borderRadius: 999,
              }}
            >
              🌍 {meal.strArea}
            </span>
          </div>
          <h1
            style={{
              margin: "14px 0 0",
              fontSize: 34,
              lineHeight: 1.2,
              letterSpacing: -0.5,
            }}
          >
            {meal.strMeal}
          </h1>
        </div>
      </div>

      <div style={{ padding: 32 }}>
        {/* Quick facts */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <div
            style={{
              flex: "1 1 150px",
              padding: "16px 20px",
              background: "#f6f7fc",
              borderRadius: 16,
            }}
          >
            <div
              style={{
                fontSize: 12,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: "#7a82a3",
              }}
            >
              Ingredients
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 22,
                fontWeight: 700,
                color: "#1f2540",
              }}
            >
              {ingredients.length}
            </div>
          </div>
          <div
            style={{
              flex: "1 1 150px",
              padding: "16px 20px",
              background: "#f6f7fc",
              borderRadius: 16,
            }}
          >
            <div
              style={{
                fontSize: 12,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: "#7a82a3",
              }}
            >
              Steps
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 22,
                fontWeight: 700,
                color: "#1f2540",
              }}
            >
              {steps.length}
            </div>
          </div>
          <div
            style={{
              flex: "1 1 150px",
              padding: "16px 20px",
              background: "#f6f7fc",
              borderRadius: 16,
            }}
          >
            <div
              style={{
                fontSize: 12,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: "#7a82a3",
              }}
            >
              Cuisine
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 22,
                fontWeight: 700,
                color: "#1f2540",
              }}
            >
              {meal.strArea}
            </div>
          </div>
        </div>

        {/* Tags */}
        {tags.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              marginTop: 24,
            }}
          >
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "6px 16px",
                  fontSize: 13,
                  color: "#5a4bd6",
                  background: "#efecff",
                  borderRadius: 999,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Ingredients */}
        <h3
          style={{
            margin: "36px 0 16px",
            fontSize: 13,
            letterSpacing: 1,
            textTransform: "uppercase",
            color: "#7a82a3",
          }}
        >
          Ingredients
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 12,
          }}
        >
          {ingredients.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "12px 16px",
                background: "#f6f7fc",
                borderRadius: 14,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 600, color: "#1f2540" }}>
                {item.name}
              </span>
              <span
                style={{ fontSize: 13, color: "#7a82a3", textAlign: "right" }}
              >
                {item.measure}
              </span>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <h3
          style={{
            margin: "36px 0 16px",
            fontSize: 13,
            letterSpacing: 1,
            textTransform: "uppercase",
            color: "#7a82a3",
          }}
        >
          Instructions
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {steps.map((step, i) => (
            <div key={i} style={{ display: "flex", gap: 16 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#fff",
                  background: "linear-gradient(135deg, #6a8dff, #a96bff)",
                  borderRadius: "50%",
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: "#4a5170",
                }}
              >
                {step}
              </p>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 36 }}
        >
          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "14px 28px",
                fontSize: 15,
                fontWeight: 600,
                color: "#fff",
                textDecoration: "none",
                background: "linear-gradient(135deg, #ff5d73, #ff9a3c)",
                borderRadius: 999,
                boxShadow: "0 10px 24px rgba(255,93,115,0.35)",
              }}
            >
              ▶ Watch on YouTube
            </a>
          )}
          {meal.strSource && (
            <a
              href={meal.strSource}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "12px 28px",
                fontSize: 15,
                fontWeight: 600,
                color: "#5a4bd6",
                textDecoration: "none",
                background: "#fff",
                border: "2px solid #6a5be6",
                borderRadius: 999,
              }}
            >
              Full recipe →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default MealCard;
