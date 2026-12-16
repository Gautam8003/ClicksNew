import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./ManageMedia.css";
import {
  GALLERY_CATEGORIES,
  REGIONS,
  WEBSITE_SECTIONS,
  resolveMediaUrl,
} from "../data/portfolioData.js";
import { useMedia } from "../context/useMedia.js";

const SESSION_KEY_STORAGE = "clicksnew_media_key";

/**
 * Private server-side photography management page (/manage-media).
 * Not linked in public navigation; requires server-verified MEDIA_ADMIN_KEY.
 */
export default function ManageMedia() {
  const { refreshMedia } = useMedia();

  const [adminKey, setAdminKey] = useState(
    () => sessionStorage.getItem(SESSION_KEY_STORAGE) || ""
  );
  const [keyInput, setKeyInput] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [providers, setProviders] = useState(null);

  const [sections, setSections] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [activeSection, setActiveSection] = useState("hero");
  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState("all");

  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  // Add-to-gallery form state
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newCategory, setNewCategory] = useState("wedding");
  const [newRegion, setNewRegion] = useState("south");
  const [newState, setNewState] = useState("Tamil Nadu");
  const [newStatus, setNewStatus] = useState("published");
  const [newFiles, setNewFiles] = useState([]);

  const showMessage = (type, text) => {
    setNotice({ type, text });
  };

  const loadProtectedMedia = useCallback(async (keyToUse) => {
    const response = await fetch("/api/media?includeDrafts=true", {
      headers: { "x-admin-key": keyToUse },
      cache: "no-store",
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.error || "Failed to load media records.");
    }
    setSections(data.sections || []);
    setGallery(data.gallery || []);
    setProviders(data.providers || null);
  }, []);

  const verifyAndUnlock = useCallback(
    async (keyToVerify) => {
      setBusy(true);
      setNotice(null);
      try {
        const res = await fetch("/api/auth", {
          method: "POST",
          headers: { "x-admin-key": keyToVerify },
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          sessionStorage.removeItem(SESSION_KEY_STORAGE);
          setAuthenticated(false);
          throw new Error(data.error || "Authentication failed.");
        }
        sessionStorage.setItem(SESSION_KEY_STORAGE, keyToVerify);
        setAdminKey(keyToVerify);
        setAuthenticated(true);
        setProviders(data.providers || null);
        await loadProtectedMedia(keyToVerify);
      } catch (err) {
        showMessage("error", err.message);
      } finally {
        setBusy(false);
      }
    },
    [loadProtectedMedia]
  );

  useEffect(() => {
    if (adminKey) {
      verifyAndUnlock(adminKey);
    }
  }, [adminKey, verifyAndUnlock]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!keyInput.trim()) {
      showMessage("error", "Please enter the server access key.");
      return;
    }
    verifyAndUnlock(keyInput.trim());
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY_STORAGE);
    setAdminKey("");
    setKeyInput("");
    setAuthenticated(false);
    setNotice(null);
  };

  const sectionSlots = useMemo(
    () =>
      sections
        .filter((item) => item.section === activeSection)
        .sort((a, b) => (a.order || 0) - (b.order || 0)),
    [sections, activeSection]
  );

  const filteredGallery = useMemo(() => {
    if (galleryCategoryFilter === "all") return gallery;
    return gallery.filter((item) => item.category === galleryCategoryFilter);
  }, [gallery, galleryCategoryFilter]);

  const handleSectionFieldChange = (id, field, value) => {
    setSections((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSaveSectionSlot = async (slot) => {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/media", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({
          type: "section",
          id: slot.id,
          updates: {
            title: slot.title,
            description: slot.description,
            status: slot.status,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Save failed.");
      await loadProtectedMedia(adminKey);
      await refreshMedia();
      showMessage("success", `Saved changes for "${slot.fieldLabel}".`);
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleReplaceSectionImage = async (slot, file) => {
    if (!file) return;
    setBusy(true);
    setNotice(null);
    try {
      const formData = new FormData();
      formData.append("targetType", "section");
      formData.append("targetId", slot.id);
      formData.append("title", slot.title || "");
      formData.append("description", slot.description || "");
      formData.append("status", slot.status || "published");
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "x-admin-key": adminKey },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Upload failed.");
      await loadProtectedMedia(adminKey);
      await refreshMedia();
      showMessage("success", `Replaced photograph for "${slot.fieldLabel}".`);
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleResetSectionImage = async (slot) => {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/media", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({
          action: "reset",
          type: "section",
          id: slot.id,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Reset failed.");
      await loadProtectedMedia(adminKey);
      await refreshMedia();
      showMessage("success", `Removed uploaded photo for "${slot.fieldLabel}".`);
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleAddGalleryPhotos = async (e) => {
    e.preventDefault();
    if (!newFiles.length) {
      showMessage("error", "Please select one or more image files to upload.");
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const formData = new FormData();
      formData.append("targetType", "gallery-add");
      formData.append("title", newTitle);
      formData.append("description", newDescription);
      formData.append("category", newCategory);
      formData.append("region", newRegion);
      formData.append("state", newState);
      formData.append("status", newStatus);
      for (const file of newFiles) {
        formData.append("files", file);
      }

      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "x-admin-key": adminKey },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Upload failed.");

      setNewTitle("");
      setNewDescription("");
      setNewFiles([]);
      e.target.reset();

      await loadProtectedMedia(adminKey);
      await refreshMedia();
      showMessage(
        "success",
        `Uploaded ${data.items?.length || 1} photograph(s) to the gallery.`
      );
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleGalleryFieldChange = (id, field, value) => {
    setGallery((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSaveGalleryItem = async (item) => {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/media", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({
          type: "gallery",
          id: item.id,
          updates: {
            title: item.title,
            description: item.description,
            category: item.category,
            region: item.region,
            state: item.state,
            status: item.status,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Save failed.");
      await loadProtectedMedia(adminKey);
      await refreshMedia();
      showMessage("success", `Updated gallery record "${item.title}".`);
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleReplaceGalleryImage = async (item, file) => {
    if (!file) return;
    setBusy(true);
    setNotice(null);
    try {
      const formData = new FormData();
      formData.append("targetType", "gallery-replace");
      formData.append("targetId", item.id);
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "x-admin-key": adminKey },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Replace failed.");
      await loadProtectedMedia(adminKey);
      await refreshMedia();
      showMessage("success", `Replaced image for "${item.title}".`);
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteGalleryItem = async (item) => {
    if (!window.confirm(`Delete "${item.title}" from the gallery?`)) return;
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/media?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
        headers: { "x-admin-key": adminKey },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Delete failed.");
      await loadProtectedMedia(adminKey);
      await refreshMedia();
      showMessage("success", `Deleted "${item.title}".`);
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setBusy(false);
    }
  };

  const moveGalleryItem = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= gallery.length) return;
    const copy = [...gallery];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIndex, 0, moved);
    setGallery(copy.map((item, idx) => ({ ...item, order: idx + 1 })));
  };

  const handleSaveGalleryOrder = async () => {
    setBusy(true);
    setNotice(null);
    try {
      const orderedIds = gallery.map((item) => item.id);
      const res = await fetch("/api/media", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({
          action: "reorder",
          orderedIds,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Reorder failed.");
      await loadProtectedMedia(adminKey);
      await refreshMedia();
      showMessage("success", "Saved new gallery display order.");
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setBusy(false);
    }
  };

  if (!authenticated) {
    return (
      <main className="manage-page manage-auth-page">
        <div className="manage-auth-card">
          <h1>ClicksNew Media Manager</h1>
          <p>
            Enter the server access key (<code>MEDIA_ADMIN_KEY</code>) to
            upload, replace, reorder, or delete website photographs.
          </p>

          {notice && (
            <div className={`manage-notice ${notice.type}`}>{notice.text}</div>
          )}

          <form onSubmit={handleLoginSubmit} className="manage-auth-form">
            <input
              type="password"
              placeholder="Server Access Key"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
            />
            <button type="submit" disabled={busy}>
              {busy ? "Verifying..." : "Unlock Media Manager"}
            </button>
          </form>

          <Link to="/" className="manage-back-link">
            Return to Public Website
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="manage-page">
      <header className="manage-header">
        <div>
          <h1>ClicksNew Media Manager</h1>
          <p className="manage-subtitle">
            Manage photographs across all 9 website sections without editing
            source code.
            {providers
              ? ` Storage: ${providers.storage} • Metadata: ${providers.metadata}`
              : ""}
          </p>
        </div>
        <div className="manage-header-actions">
          <Link to="/" className="manage-btn-secondary">
            View Public Site
          </Link>
          <button
            type="button"
            className="manage-btn-secondary"
            onClick={handleLogout}
          >
            Lock
          </button>
        </div>
      </header>

      {notice && (
        <div className={`manage-notice ${notice.type}`}>{notice.text}</div>
      )}

      <section className="manage-controls">
        <label htmlFor="section-selector">
          <strong>Website Section:</strong>
        </label>
        <select
          id="section-selector"
          value={activeSection}
          onChange={(e) => setActiveSection(e.target.value)}
        >
          {WEBSITE_SECTIONS.map((sec) => (
            <option key={sec.id} value={sec.id}>
              {sec.label}
            </option>
          ))}
        </select>
      </section>

      {activeSection !== "gallery" ? (
        <section className="manage-slots-grid">
          {sectionSlots.map((slot) => {
            const previewUrl = resolveMediaUrl(slot.url);
            return (
              <article className="manage-card" key={slot.id}>
                <div className="manage-card-head">
                  <h3>{slot.fieldLabel}</h3>
                  <span className="manage-id-badge">{slot.id}</span>
                </div>

                <div className="manage-preview-box">
                  {previewUrl ? (
                    <img src={previewUrl} alt={slot.title || slot.fieldLabel} />
                  ) : (
                    <div className="manage-empty-preview">
                      No optional image set
                    </div>
                  )}
                </div>

                <div className="manage-fields">
                  <label>
                    Title / Caption
                    <input
                      type="text"
                      value={slot.title || ""}
                      onChange={(e) =>
                        handleSectionFieldChange(slot.id, "title", e.target.value)
                      }
                    />
                  </label>
                  <label>
                    Description
                    <textarea
                      rows={2}
                      value={slot.description || ""}
                      onChange={(e) =>
                        handleSectionFieldChange(
                          slot.id,
                          "description",
                          e.target.value
                        )
                      }
                    />
                  </label>
                  <label>
                    Publication Status
                    <select
                      value={slot.status || "published"}
                      onChange={(e) =>
                        handleSectionFieldChange(slot.id, "status", e.target.value)
                      }
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft (Hidden)</option>
                    </select>
                  </label>
                </div>

                <div className="manage-card-actions">
                  <label className="manage-file-btn">
                    {previewUrl ? "Replace Photo" : "Upload Photo"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      disabled={busy}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        handleReplaceSectionImage(slot, file);
                      }}
                    />
                  </label>

                  <button
                    type="button"
                    className="manage-btn-primary"
                    disabled={busy}
                    onClick={() => handleSaveSectionSlot(slot)}
                  >
                    Save Changes
                  </button>

                  {slot.storageId && (
                    <button
                      type="button"
                      className="manage-btn-danger"
                      disabled={busy}
                      onClick={() => handleResetSectionImage(slot)}
                    >
                      Delete Uploaded
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section className="manage-gallery-panel">
          <form className="manage-add-form" onSubmit={handleAddGalleryPhotos}>
            <h2>Add New Gallery Photographs</h2>
            <div className="manage-form-grid">
              <label>
                Image Title
                <input
                  type="text"
                  placeholder="e.g. Madurai Temple Muhurtham"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </label>

              <label>
                Occasion / Category
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                >
                  {GALLERY_CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Indian Region
                <select
                  value={newRegion}
                  onChange={(e) => setNewRegion(e.target.value)}
                >
                  {REGIONS.filter((r) => r.id !== "all").map((reg) => (
                    <option key={reg.id} value={reg.id}>
                      {reg.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                State
                <input
                  type="text"
                  placeholder="e.g. Tamil Nadu"
                  value={newState}
                  onChange={(e) => setNewState(e.target.value)}
                />
              </label>

              <label>
                Publication Status
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </label>

              <label>
                Select Image(s) (JPG, PNG, WebP, AVIF — max 10MB each)
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  multiple
                  onChange={(e) => setNewFiles(Array.from(e.target.files || []))}
                />
              </label>
            </div>

            <label className="manage-full-field">
              Caption / Description
              <textarea
                rows={2}
                placeholder="Short story or ritual context for this photograph"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
              />
            </label>

            <button type="submit" className="manage-btn-primary" disabled={busy}>
              {busy ? "Uploading..." : "Upload to Gallery"}
            </button>
          </form>

          <div className="manage-gallery-toolbar">
            <div className="manage-filter-row">
              <label htmlFor="gallery-cat-filter">
                <strong>Filter Category:</strong>
              </label>
              <select
                id="gallery-cat-filter"
                value={galleryCategoryFilter}
                onChange={(e) => setGalleryCategoryFilter(e.target.value)}
              >
                {GALLERY_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {galleryCategoryFilter === "all" && (
              <button
                type="button"
                className="manage-btn-primary"
                disabled={busy}
                onClick={handleSaveGalleryOrder}
              >
                Save Display Order
              </button>
            )}
          </div>

          <div className="manage-slots-grid">
            {filteredGallery.map((item) => {
              const globalIndex = gallery.findIndex((g) => g.id === item.id);
              return (
                <article className="manage-card" key={item.id}>
                  <div className="manage-card-head">
                    <h3>#{item.order} — {item.title}</h3>
                    <span className="manage-id-badge">{item.id}</span>
                  </div>

                  <div className="manage-preview-box">
                    <img
                      src={resolveMediaUrl(item.url)}
                      alt={item.title}
                    />
                  </div>

                  <div className="manage-fields">
                    <label>
                      Title
                      <input
                        type="text"
                        value={item.title || ""}
                        onChange={(e) =>
                          handleGalleryFieldChange(item.id, "title", e.target.value)
                        }
                      />
                    </label>

                    <label>
                      Description / Caption
                      <textarea
                        rows={2}
                        value={item.description || ""}
                        onChange={(e) =>
                          handleGalleryFieldChange(
                            item.id,
                            "description",
                            e.target.value
                          )
                        }
                      />
                    </label>

                    <div className="manage-two-col">
                      <label>
                        Category
                        <select
                          value={item.category || "wedding"}
                          onChange={(e) =>
                            handleGalleryFieldChange(
                              item.id,
                              "category",
                              e.target.value
                            )
                          }
                        >
                          {GALLERY_CATEGORIES.filter((c) => c.id !== "all").map(
                            (cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.label}
                              </option>
                            )
                          )}
                        </select>
                      </label>

                      <label>
                        Region
                        <select
                          value={item.region || "south"}
                          onChange={(e) =>
                            handleGalleryFieldChange(
                              item.id,
                              "region",
                              e.target.value
                            )
                          }
                        >
                          {REGIONS.filter((r) => r.id !== "all").map((reg) => (
                            <option key={reg.id} value={reg.id}>
                              {reg.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="manage-two-col">
                      <label>
                        State
                        <input
                          type="text"
                          value={item.state || ""}
                          onChange={(e) =>
                            handleGalleryFieldChange(
                              item.id,
                              "state",
                              e.target.value
                            )
                          }
                        />
                      </label>

                      <label>
                        Status
                        <select
                          value={item.status || "published"}
                          onChange={(e) =>
                            handleGalleryFieldChange(
                              item.id,
                              "status",
                              e.target.value
                            )
                          }
                        >
                          <option value="published">Published</option>
                          <option value="draft">Draft</option>
                        </select>
                      </label>
                    </div>
                  </div>

                  <div className="manage-card-actions">
                    <label className="manage-file-btn">
                      Replace Photo
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        disabled={busy}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          e.target.value = "";
                          handleReplaceGalleryImage(item, file);
                        }}
                      />
                    </label>

                    <button
                      type="button"
                      className="manage-btn-primary"
                      disabled={busy}
                      onClick={() => handleSaveGalleryItem(item)}
                    >
                      Save Changes
                    </button>

                    {galleryCategoryFilter === "all" && (
                      <>
                        <button
                          type="button"
                          className="manage-btn-secondary"
                          disabled={busy || globalIndex <= 0}
                          onClick={() => moveGalleryItem(globalIndex, -1)}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="manage-btn-secondary"
                          disabled={busy || globalIndex >= gallery.length - 1}
                          onClick={() => moveGalleryItem(globalIndex, 1)}
                        >
                          ↓
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      className="manage-btn-danger"
                      disabled={busy}
                      onClick={() => handleDeleteGalleryItem(item)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
