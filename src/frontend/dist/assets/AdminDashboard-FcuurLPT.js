import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-B1LwTICR.js";
import { u as useActor, a as useQuery, c as createActor } from "./backend-CYMlCa5j.js";
function useGetAllFeedback() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["feedback"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFeedback();
    },
    enabled: !!actor && !isFetching
  });
}
const ADMIN_PASSWORD = "admin123";
function downloadCSV(data) {
  const headers = "Date,Rating,NPS,Category,Comment,ContactOk";
  const rows = data.map((d) => {
    const comment = d.comment.replace(/"/g, '""');
    return `${d.date},${Number(d.starRating)},${Number(d.npsScore)},${d.category},"${comment}",${d.contactOk ? "Yes" : "No"}`;
  }).join("\n");
  const blob = new Blob([`${headers}
${rows}`], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "service_feedback_data.csv";
  a.click();
  window.URL.revokeObjectURL(url);
}
function Stars({ count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-500 font-bold", children: [
    "★".repeat(count),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/30", children: "★".repeat(5 - count) })
  ] });
}
function LoginScreen({ onLogin }) {
  const [password, setPassword] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onLogin();
    } else {
      setError("Incorrect password");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[60vh] flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-3xl shadow-xl p-8 w-full max-w-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-black text-foreground text-center mb-2", children: "Admin Dashboard" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-center text-sm mb-6", children: "Enter your password to continue" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          "data-ocid": "admin.password_input",
          type: "password",
          value: password,
          onChange: (e) => {
            setPassword(e.target.value);
            setError("");
          },
          placeholder: "Password",
          className: "w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        }
      ),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          "data-ocid": "admin.login_error",
          className: "text-red-500 text-sm font-medium text-center",
          children: error
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          "data-ocid": "admin.login_button",
          type: "submit",
          className: "w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition active:scale-95",
          children: "Login"
        }
      )
    ] })
  ] }) });
}
function Dashboard() {
  const { data, isLoading, isError } = useGetAllFeedback();
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "admin.loading_state",
        className: "flex justify-center py-20 text-muted-foreground text-lg",
        children: "Loading..."
      }
    );
  }
  if (isError) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "admin.error_state",
        className: "flex justify-center py-20 text-red-500",
        children: "Failed to load feedback. Please try again."
      }
    );
  }
  const entries = data ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-black text-foreground", children: "Feedback Logs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-medium mt-1", children: "Internal data analysis portal" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          "data-ocid": "admin.download_csv_button",
          type: "button",
          onClick: () => downloadCSV(entries),
          className: "bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-6 py-3 rounded-xl shadow-lg shadow-emerald-100 transition active:scale-95 whitespace-nowrap",
          children: "Download CSV"
        }
      )
    ] }),
    entries.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "admin.empty_state",
        className: "bg-card border border-border rounded-2xl p-12 text-center",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "No feedback submissions yet." })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl overflow-hidden shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest", children: "Rating" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest", children: "NPS Score" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest", children: "Comment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest", children: "Contact OK" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: entries.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          "data-ocid": `admin.table.item.${i + 1}`,
          className: "border-b border-border last:border-0 hover:bg-muted/30 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-muted-foreground whitespace-nowrap", children: entry.date }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stars, { count: Number(entry.starRating) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm font-bold text-foreground", children: Number(entry.npsScore) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md uppercase", children: entry.category || "N/A" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-muted-foreground max-w-xs", children: entry.comment.length > 50 ? `${entry.comment.slice(0, 50)}...` : entry.comment || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "—" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: entry.contactOk ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-green-50 text-green-600 px-2 py-1 rounded-md", children: "Yes" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-red-50 text-red-500 px-2 py-1 rounded-md", children: "No" }) })
          ]
        },
        String(entry.id)
      )) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        "data-ocid": "admin.back_to_form_link",
        to: "/",
        className: "text-sm font-bold text-indigo-600 hover:text-indigo-700 transition",
        children: "← Back to Feedback Form"
      }
    ) })
  ] });
}
function AdminDashboard() {
  const [loggedIn, setLoggedIn] = reactExports.useState(false);
  if (!loggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginScreen, { onLogin: () => setLoggedIn(true) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, {});
}
export {
  AdminDashboard as default
};
