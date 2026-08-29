import React, { useState, useEffect, useCallback, createContext } from "react";
import { useAuth } from "./useAuth";

export const InteractionContext = createContext();

const LIKES_KEY = "cookrecipe-likes-v2";
const LIKED_BY_ME_KEY = "cookrecipe-likedByMe-v2";
const COMMENTS_KEY = "cookrecipe-comments-v2";

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn("Gagal simpan ke localStorage:", e);
  }
}

export const InteractionProvider = ({ children }) => {
  const { user } = useAuth();

  const [likes, setLikes] = useState(() => loadJSON(LIKES_KEY, {}));
  const [likedByMe, setLikedByMe] = useState(() => loadJSON(LIKED_BY_ME_KEY, {}));
  const [comments, setComments] = useState(() => loadJSON(COMMENTS_KEY, {}));

  useEffect(() => {
    saveJSON(LIKES_KEY, likes);
  }, [likes]);
  useEffect(() => {
    saveJSON(LIKED_BY_ME_KEY, likedByMe);
  }, [likedByMe]);
  useEffect(() => {
    saveJSON(COMMENTS_KEY, comments);
  }, [comments]);

  const userKey = user ? `user-${user.id}` : "guest";

  const hasLiked = useCallback((mealId) => !!(likedByMe[userKey] || {})[String(mealId)], [likedByMe, userKey]);

  const getLikeCount = useCallback((mealId) => Number(likes[String(mealId)]) || 0, [likes]);

  const toggleLike = useCallback(
    (mealId) => {
      const id = String(mealId);
      const already = !!(likedByMe[userKey] || {})[id];

      setLikedByMe((prev) => {
        const userMap = { ...(prev[userKey] || {}) };
        if (already) delete userMap[id];
        else userMap[id] = true;
        const next = { ...prev, [userKey]: userMap };
        saveJSON(LIKED_BY_ME_KEY, next);
        return next;
      });

      setLikes((prev) => {
        const current = Number(prev[id]) || 0;
        const next = {
          ...prev,
          [id]: already ? Math.max(0, current - 1) : current + 1,
        };
        saveJSON(LIKES_KEY, next);
        return next;
      });
    },
    [likedByMe, userKey],
  );

  const getComments = useCallback((mealId) => comments[String(mealId)] || [], [comments]);

  const getCommentCount = useCallback((mealId) => (comments[String(mealId)] || []).length, [comments]);

  const addComment = useCallback(
    (mealId, text) => {
      if (!user) return { success: false, message: "Login dulu untuk komentar" };
      if (!text?.trim()) return { success: false, message: "Komentar tidak boleh kosong" };

      const id = String(mealId);
      const newComment = {
        id: Date.now(),
        userId: user.id,
        username: user.username,
        name: user.name,
        text: text.trim(),
        date: new Date().toISOString(),
        mealId: id,
      };

      setComments((prev) => {
        const list = prev[id] || [];
        const next = { ...prev, [id]: [newComment, ...list] };
        saveJSON(COMMENTS_KEY, next);
        return next;
      });

      return { success: true };
    },
    [user],
  );

  const deleteComment = useCallback(
    (mealId, commentId) => {
      if (!user) return { success: false, message: "Belum login" };
      const id = String(mealId);
      setComments((prev) => {
        const list = (prev[id] || []).filter((c) => !(c.id === commentId && c.userId === user.id));
        const next = { ...prev, [id]: list };
        saveJSON(COMMENTS_KEY, next);
        return next;
      });
      return { success: true };
    },
    [user],
  );

  const editComment = useCallback(
    (mealId, commentId, newText) => {
      if (!user) return { success: false, message: "Belum login" };
      if (!newText?.trim()) return { success: false, message: "Komentar tidak boleh kosong" };

      const id = String(mealId);
      let found = false;

      setComments((prev) => {
        const list = (prev[id] || []).map((c) => {
          if (c.id === commentId && c.userId === user.id) {
            found = true;
            return {
              ...c,
              text: newText.trim(),
              editedAt: new Date().toISOString(),
            };
          }
          return c;
        });
        const next = { ...prev, [id]: list };
        saveJSON(COMMENTS_KEY, next);
        return next;
      });

      return found ? { success: true } : { success: false, message: "Komentar tidak ditemukan" };
    },
    [user],
  );

  /** Ambil semua komentar milik user yang sedang login (lintas resep) */
  const getMyComments = useCallback(() => {
    if (!user) return [];
    const result = [];
    Object.entries(comments).forEach(([mealId, list]) => {
      (list || []).forEach((c) => {
        if (c.userId === user.id) {
          result.push({ ...c, mealId });
        }
      });
    });
    // Terbaru dulu
    return result.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [comments, user]);

  return (
    <InteractionContext.Provider
      value={{
        toggleLike,
        getLikeCount,
        hasLiked,
        getComments,
        addComment,
        deleteComment,
        editComment,
        getCommentCount,
        getMyComments,
      }}
    >
      {children}
    </InteractionContext.Provider>
  );
};
