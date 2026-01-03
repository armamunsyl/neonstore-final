import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MyProfile = () => {
  const { user, updateUserProfile } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    document.title = "Profile";
    if (user) {
      setName(user.displayName || "");
      setPhotoURL(user.photoURL || "");
    }
  }, [user]);

  const handleUpdate = (e) => {
    e.preventDefault();
    setUpdating(true);
    updateUserProfile(name, photoURL)
      .then(() => {
        toast.success("Profile updated successfully!");
        setUpdating(false);
      })
      .catch(() => {
        toast.error("Failed to update profile!");
        setUpdating(false);
      });
  };

  return (
    <section className="mx-auto min-h-[80vh] w-full max-w-6xl px-4 pb-16">
      <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="glass-card flex flex-col items-center px-6 py-10 text-center md:px-10">
          <div className="relative">
            <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-[var(--accent)] bg-[rgba(255,255,255,0.08)]">
              <img
                src={user?.photoURL && user.photoURL !== "" ? user.photoURL : ""}
                alt="User Avatar"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="absolute -bottom-2 -right-2 rounded-full border border-[rgba(255,255,255,0.12)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--muted)]">
              Active
            </span>
          </div>
          <h2 className="mt-6 text-2xl font-semibold">
            {user?.displayName && user.displayName !== "" ? user.displayName : "No Name"}
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">{user?.email || "No Email"}</p>

          <div className="mt-8 w-full rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(8,12,18,0.7)] p-4 text-left text-xs text-[var(--muted)]">
            <p className="uppercase tracking-[0.3em]">Profile Status</p>
            <p className="mt-2 text-sm text-[var(--text)]">
              Verified player profile with secure login and updated preferences.
            </p>
          </div>
        </div>

        <div className="glass-card px-6 py-10 md:px-10">
          <h3 className="text-2xl font-semibold">Update your profile</h3>
          <p className="mt-3 text-sm text-[var(--muted)]">
            Keep your public information current for safer collaboration and team invites.
          </p>

          <form onSubmit={handleUpdate} className="mt-8 space-y-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                Display name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="mt-2 w-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(8,12,18,0.8)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                Photo URL
              </label>
              <input
                type="text"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                placeholder="Enter photo URL"
                className="mt-2 w-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(8,12,18,0.8)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={updating}
              className="btn-primary w-full justify-center"
            >
              {updating ? "Updating..." : "Update Info"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default MyProfile;
