import { useGetAllFeedback } from "@/hooks/useQueries";
import type { FeedbackEntry } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

const ADMIN_PASSWORD = "admin123";

// --- CSV Export ---
function downloadCSV(data: FeedbackEntry[]) {
  const headers = "Date,Rating,NPS,Category,Comment,ContactOk";
  const rows = data
    .map((d) => {
      const comment = d.comment.replace(/"/g, '""');
      return `${d.date},${Number(d.starRating)},${Number(d.npsScore)},${d.category},"${comment}",${d.contactOk ? "Yes" : "No"}`;
    })
    .join("\n");
  const blob = new Blob([`${headers}\n${rows}`], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "service_feedback_data.csv";
  a.click();
  window.URL.revokeObjectURL(url);
}

// --- Star display ---
function Stars({ count }: { count: number }) {
  return (
    <span className="text-amber-500 font-bold">
      {"★".repeat(count)}
      <span className="text-muted-foreground/30">{"★".repeat(5 - count)}</span>
    </span>
  );
}

// --- Login Screen ---
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onLogin();
    } else {
      setError("Incorrect password");
    }
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="bg-card border border-border rounded-3xl shadow-xl p-8 w-full max-w-sm">
        <h1 className="text-2xl font-black text-foreground text-center mb-2">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground text-center text-sm mb-6">
          Enter your password to continue
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            data-ocid="admin.password_input"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {error && (
            <p
              data-ocid="admin.login_error"
              className="text-red-500 text-sm font-medium text-center"
            >
              {error}
            </p>
          )}
          <button
            data-ocid="admin.login_button"
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition active:scale-95"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

// --- Dashboard Screen ---
function Dashboard() {
  const { data, isLoading, isError } = useGetAllFeedback();

  if (isLoading) {
    return (
      <div
        data-ocid="admin.loading_state"
        className="flex justify-center py-20 text-muted-foreground text-lg"
      >
        Loading...
      </div>
    );
  }

  if (isError) {
    return (
      <div
        data-ocid="admin.error_state"
        className="flex justify-center py-20 text-red-500"
      >
        Failed to load feedback. Please try again.
      </div>
    );
  }

  const entries = data ?? [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black text-foreground">Feedback Logs</h2>
          <p className="text-muted-foreground font-medium mt-1">
            Internal data analysis portal
          </p>
        </div>
        <button
          data-ocid="admin.download_csv_button"
          type="button"
          onClick={() => downloadCSV(entries)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-6 py-3 rounded-xl shadow-lg shadow-emerald-100 transition active:scale-95 whitespace-nowrap"
        >
          Download CSV
        </button>
      </div>

      {/* Table */}
      {entries.length === 0 ? (
        <div
          data-ocid="admin.empty_state"
          className="bg-card border border-border rounded-2xl p-12 text-center"
        >
          <p className="text-muted-foreground text-lg">
            No feedback submissions yet.
          </p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest">
                    Date
                  </th>
                  <th className="px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest">
                    Rating
                  </th>
                  <th className="px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest">
                    NPS Score
                  </th>
                  <th className="px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest">
                    Category
                  </th>
                  <th className="px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest">
                    Comment
                  </th>
                  <th className="px-4 py-3 text-xs font-black text-muted-foreground uppercase tracking-widest">
                    Contact OK
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, i) => (
                  <tr
                    key={String(entry.id)}
                    data-ocid={`admin.table.item.${i + 1}`}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-4 py-3 text-sm text-muted-foreground whitespace-nowrap">
                      {entry.date}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <Stars count={Number(entry.starRating)} />
                    </td>
                    <td className="px-4 py-3 text-sm font-bold text-foreground">
                      {Number(entry.npsScore)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md uppercase">
                        {entry.category || "N/A"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground max-w-xs">
                      {entry.comment.length > 50
                        ? `${entry.comment.slice(0, 50)}...`
                        : entry.comment || <span className="italic">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      {entry.contactOk ? (
                        <span className="text-xs font-bold bg-green-50 text-green-600 px-2 py-1 rounded-md">
                          Yes
                        </span>
                      ) : (
                        <span className="text-xs font-bold bg-red-50 text-red-500 px-2 py-1 rounded-md">
                          No
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Back link */}
      <div className="mt-8">
        <Link
          data-ocid="admin.back_to_form_link"
          to="/"
          className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition"
        >
          ← Back to Feedback Form
        </Link>
      </div>
    </div>
  );
}

// --- Main Component ---
export default function AdminDashboard() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return <LoginScreen onLogin={() => setLoggedIn(true)} />;
  }

  return <Dashboard />;
}
