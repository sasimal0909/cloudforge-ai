
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Play,
  Workflow,
  Pencil,
  Trash2,
  RefreshCw,
  LayoutDashboard,
  Search,
  Zap,
  Activity,
  CheckCircle2,
  Clock3,
  X,
  ArrowLeft,
  Sparkles,
  CircleHelp,
  ListOrdered,
  MessageSquare,
  Info,
  Menu,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

/* ============================================================
   STYLES
============================================================ */

const CSS = `
body {
  display: block !important;
  margin: 0 !important;
  padding: 0 !important;
  place-items: normal !important;
}

#root {
  width: 100% !important;
  max-width: none !important;
  margin: 0 !important;
  padding: 0 !important;
  text-align: left !important;
}

.cfw {
  --violet: #7c3aed;
  --violet-dark: #6d28d9;
  --slate: #64748b;
  --line: #e2e8f0;

  min-height: 100vh;
  width: 100%;
  background: #f7f8fc;
  color: #1e293b;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.5;
  overflow-x: clip;
}

.cfw *,
.cfw *::before,
.cfw *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.cfw button {
  font: inherit;
  cursor: pointer;
  border: 0;
  background: none;
  color: inherit;
}

.cfw svg {
  flex-shrink: 0;
}

@keyframes cfw-spin {
  to { transform: rotate(360deg); }
}

@keyframes cfw-pulse {
  50% { opacity: .5; }
}

@keyframes cfw-modal-in {
  from {
    opacity: 0;
    transform: translateY(12px) scale(.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.cfw .spin {
  animation: cfw-spin 1s linear infinite;
}

/* Sidebar */

.cfw .side {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 30;
  display: flex;
  flex-direction: column;
  width: 256px;
  background: #fff;
  border-right: 1px solid var(--line);
}

.cfw .side-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 80px;
  min-height: 80px;
  padding: 0 28px;
  border-bottom: 1px solid #f1f5f9;
}

.cfw .logo-icon {
  display: flex;
  padding: 10px;
  border-radius: 14px;
  color: #fff;
  background: var(--violet);
  box-shadow: 0 8px 22px rgba(124,58,237,.25);
}

.cfw .logo-text {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.02em;
}

.cfw .accent {
  color: var(--violet);
}

.cfw .side-close {
  display: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin-left: auto;
  border-radius: 9px;
  color: #64748b;
  background: #f8fafc;
}

.cfw .side-body {
  flex: 1;
  padding: 28px 16px;
  overflow-y: auto;
}

.cfw .side-label {
  margin-bottom: 16px;
  padding: 0 12px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #94a3b8;
}

.cfw .nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin-bottom: 8px;
  padding: 14px 16px;
  border-radius: 12px;
  font-size: 14px;
  text-align: left;
}

.cfw .nav-link {
  font-weight: 500;
  color: var(--slate);
  transition: background .2s, color .2s;
}

.cfw .nav-link:hover {
  background: #f8fafc;
  color: var(--violet);
}

.cfw .nav-active {
  font-weight: 700;
  color: #6d28d9;
  background: #f5f3ff;
  box-shadow: inset 3px 0 0 #7c3aed;
}

.cfw .nav-active .count {
  margin-left: auto;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 12px;
  background: #ede9fe;
}

.cfw .platform {
  margin-top: 36px;
}

.cfw .side-foot {
  margin-top: auto;
  padding: 20px;
}

.cfw .copy {
  text-align: center;
  font-size: 10px;
  color: #94a3b8;
}

/* Mobile navigation */

.cfw .mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #fff;
  color: #475569;
}

.cfw .mobile-menu-btn:hover {
  background: #f5f3ff;
  color: var(--violet);
  border-color: #ddd6fe;
}

.cfw .mobile-overlay {
  position: fixed;
  inset: 0;
  z-index: 25;
  width: 100%;
  height: 100%;
  background: rgba(15,23,42,.48);
}

/* Main layout */

.cfw .main {
  min-height: 100vh;
  min-width: 0;
  width: 100%;
}

.cfw .top {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 80px;
  padding: 0 20px;
  background: rgba(255,255,255,.94);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--line);
}

.cfw .top-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.cfw .crumb {
  min-width: 0;
  font-size: 14px;
}

.cfw .crumb-label {
  display: block;
  color: #94a3b8;
}

.cfw .top-title h2 {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
}

.cfw .top-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cfw .back-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  border-radius: 9px;
  color: var(--violet);
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
}

.cfw .back-btn:hover {
  background: #f5f3ff;
}

.cfw .user {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-left: 16px;
  border-left: 1px solid var(--line);
}

.cfw .user-text {
  display: none;
  text-align: right;
}

.cfw .user-text b {
  display: block;
  font-size: 14px;
  color: #1e293b;
}

.cfw .user-text small {
  font-size: 12px;
  color: #94a3b8;
}

.cfw .avatar {
  align-items: center;
  gap: 8px;
  display: flex;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
  color: #6d28d9;
  background: #ede9fe;
  border: 1px solid #ddd6fe;
}

.cfw .page {
  width: 100%;
  max-width: 1450px;
  min-width: 0;
  margin: 0 auto;
  padding: 24px;
}

/* Page heading */

.cfw .heading {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  min-width: 0;
}

.cfw .tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: #6d28d9;
  background: #f5f3ff;
  border: 1px solid #ede9fe;
}

.cfw .heading h2 {
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -.02em;
  color: #0f172a;
  overflow-wrap: anywhere;
}

.cfw .heading p {
  max-width: 560px;
  margin-top: 12px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--slate);
}

.cfw .btn-grad {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 24px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(90deg, #7c3aed, #2563eb);
  box-shadow: 0 8px 20px rgba(124,58,237,.25);
  transition: transform .2s, box-shadow .2s;
}

.cfw .btn-grad:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(124,58,237,.3);
}

.cfw .btn-grad:disabled {
  opacity: .5;
  cursor: not-allowed;
}

/* Alerts */

.cfw .alert {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 28px;
  padding: 16px;
  border-radius: 12px;
  font-size: 14px;
  border: 1px solid;
  overflow-wrap: anywhere;
}

.cfw .alert button {
  display: flex;
  flex-shrink: 0;
  margin-left: auto;
}

.cfw .alert-ok {
  font-weight: 500;
  color: #047857;
  background: #ecfdf5;
  border-color: #a7f3d0;
}

.cfw .alert-err {
  color: #b91c1c;
  background: #fef2f2;
  border-color: #fecaca;
}

/* Statistics */

.cfw .stats {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  margin-top: 36px;
}

.cfw .stat {
  min-width: 0;
  padding: 20px;
  border-radius: 16px;
  background: #fff;
  border: 1px solid var(--line);
  box-shadow: 0 1px 2px rgba(15,23,42,.05);
}

.cfw .stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cfw .stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
}

.cfw .tone-violet {
  background: #f5f3ff;
  color: #7c3aed;
}

.cfw .tone-emerald {
  background: #ecfdf5;
  color: #059669;
}

.cfw .tone-amber {
  background: #fffbeb;
  color: #d97706;
}

.cfw .stat-top span {
  font-size: 12px;
  font-weight: 600;
  color: #94a3b8;
}

.cfw .stat-top span.g {
  color: #059669;
}

.cfw .stat-top span.a {
  color: #d97706;
}

.cfw .stat .num {
  margin-top: 20px;
  font-size: 30px;
  font-weight: 800;
  color: #0f172a;
}

.cfw .stat .lbl {
  margin-top: 4px;
  font-size: 14px;
  color: var(--slate);
}

/* Form modal */

.cfw .form-card {
  overflow: hidden;
  border-radius: 16px;
  background: #fff;
  border: 1px solid var(--line);
  box-shadow: 0 1px 2px rgba(15,23,42,.05);
}

.cfw .form-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 24px;
  border-bottom: 1px solid #f1f5f9;
}

.cfw .form-head h3 {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
}

.cfw .form-head p {
  margin-top: 4px;
  font-size: 14px;
  color: var(--slate);
}

.cfw .x-btn {
  display: flex;
  flex-shrink: 0;
  padding: 8px;
  border-radius: 10px;
  color: #94a3b8;
}

.cfw .x-btn:hover {
  background: #f1f5f9;
  color: #334155;
}

.cfw form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
}

.cfw label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.cfw .input {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: #f8fafc;
  font: inherit;
  font-size: 14px;
  color: #0f172a;
  outline: 0;
  transition: border-color .2s, background .2s, box-shadow .2s;
}

.cfw .input::placeholder {
  color: #94a3b8;
}

.cfw .input:focus {
  border-color: #a78bfa;
  background: #fff;
  box-shadow: 0 0 0 4px #f5f3ff;
}

.cfw textarea.input {
  resize: vertical;
  min-height: 90px;
}

.cfw .form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid #f1f5f9;
}

.cfw .form-actions .btn-grad {
  padding: 12px 24px;
}

.cfw .btn-cancel {
  padding: 12px 24px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--slate);
  border: 1px solid var(--line);
}

.cfw .btn-cancel:hover {
  background: #f8fafc;
}

.cfw .form-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(15,23,42,.58);
  backdrop-filter: blur(5px);
}

.cfw .form-modal {
  width: 100%;
  max-width: 760px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  overscroll-behavior: contain;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 25px 70px rgba(15,23,42,.25);
  animation: cfw-modal-in .2s ease-out;
}

.cfw .form-modal .form-card {
  border: 0;
  border-radius: 18px;
  box-shadow: none;
}

.cfw .form-modal .form-head {
  position: sticky;
  top: 0;
  z-index: 5;
  background: #fff;
}

.cfw .form-modal .form-actions {
  position: sticky;
  bottom: 0;
  z-index: 5;
  background: #fff;
}

/* Workflow step builder */

.cfw .steps-section {
  min-width: 0;
  padding: 22px;
  border: 1px solid #e9e5ff;
  border-radius: 16px;
  background: #fcfbff;
}

.cfw .steps-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.cfw .steps-heading h4 {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 16px;
  font-weight: 750;
  color: #1e293b;
}

.cfw .steps-heading p {
  margin-top: 5px;
  font-size: 12px;
  color: #64748b;
}

.cfw .step-add {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 10px 14px;
  border-radius: 10px;
  background: #ede9fe;
  color: #6d28d9;
  font-size: 13px;
  font-weight: 700;
}

.cfw .step-add:hover {
  background: #ddd6fe;
}

.cfw .steps-info {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-top: 18px;
  padding: 12px;
  border-radius: 10px;
  background: #f5f3ff;
  color: #6d28d9;
  font-size: 12px;
  line-height: 1.6;
}

.cfw .steps-info svg {
  margin-top: 2px;
}

.cfw .steps-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 18px;
}

.cfw .step-card {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #fff;
}

.cfw .step-number {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: #ede9fe;
  color: #6d28d9;
  font-size: 13px;
  font-weight: 800;
}

.cfw .step-content {
  flex: 1;
  min-width: 0;
}

.cfw .step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.cfw .step-type {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 9px;
  border-radius: 7px;
  background: #f5f3ff;
  color: #6d28d9;
  font-size: 11px;
  font-weight: 800;
}

.cfw .step-remove {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  color: #ef4444;
  background: #fef2f2;
}

.cfw .step-remove:hover {
  background: #fee2e2;
}

.cfw .step-empty {
  margin-top: 18px;
  padding: 28px 16px;
  border: 1px dashed #c4b5fd;
  border-radius: 12px;
  text-align: center;
  background: #fff;
}

.cfw .step-empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  margin: 0 auto 10px;
  border-radius: 12px;
  background: #f5f3ff;
  color: #7c3aed;
}

.cfw .step-empty h5 {
  font-size: 14px;
  color: #334155;
}

.cfw .step-empty p {
  margin-top: 5px;
  font-size: 12px;
  color: #94a3b8;
}

/* Workflow list toolbar */

.cfw .list {
  margin-top: 40px;
  min-width: 0;
}

.cfw .list-head {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
}

.cfw .list-head h3 {
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
}

.cfw .list-head p {
  margin-top: 4px;
  font-size: 14px;
  color: var(--slate);
}

.cfw .btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--slate);
  background: #fff;
  border: 1px solid var(--line);
}

.cfw .btn-outline:hover:not(:disabled) {
  border-color: #ddd6fe;
  color: var(--violet);
}

.cfw .btn-outline:disabled {
  opacity: .5;
  cursor: not-allowed;
}

.cfw .toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
  min-width: 0;
}

.cfw .search {
  position: relative;
  flex: 1;
  min-width: 0;
}

.cfw .search svg {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
}

.cfw .search input {
  width: 100%;
  min-width: 0;
  padding: 12px 16px 12px 44px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: #fff;
  font: inherit;
  font-size: 14px;
  outline: 0;
}

.cfw .search input:focus {
  border-color: #a78bfa;
  box-shadow: 0 0 0 4px #f5f3ff;
}

.cfw .filters {
  display: flex;
  min-width: 0;
  padding: 4px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid var(--line);
}

.cfw .filters button {
  flex: 1;
  min-width: 0;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  color: var(--slate);
}

.cfw .filters button:hover {
  background: #f8fafc;
}

.cfw .filters button.on {
  color: #fff;
  background: var(--violet);
  box-shadow: 0 1px 2px rgba(0,0,0,.1);
}

/* Workflow cards */

.cfw .grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  width: 100%;
  min-width: 0;
  margin-top: 28px;
}

.cfw .skeleton {
  min-width: 0;
  height: 224px;
  padding: 24px;
  border-radius: 16px;
  background: #fff;
  border: 1px solid var(--line);
  animation: cfw-pulse 2s ease-in-out infinite;
}

.cfw .skeleton div {
  border-radius: 6px;
  background: #f1f5f9;
}

.cfw .empty {
  margin-top: 28px;
  padding: 64px 24px;
  border-radius: 16px;
  text-align: center;
  background: #fff;
  border: 1px dashed #cbd5e1;
}

.cfw .empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  margin: 0 auto;
  border-radius: 16px;
}

.cfw .empty h3 {
  margin-top: 20px;
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
}

.cfw .empty p {
  max-width: 440px;
  margin: 8px auto 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--slate);
}

.cfw .empty .btn-solid {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  padding: 12px 20px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  background: var(--violet);
}

.cfw .empty .btn-solid:hover {
  background: var(--violet-dark);
}

.cfw .wf {
  position: relative;
  min-width: 0;
  width: 100%;
  overflow: hidden;
  padding: 24px;
  border-radius: 16px;
  background: #fff;
  border: 1px solid rgba(226,232,240,.8);
  box-shadow: 0 1px 2px rgba(15,23,42,.05);
  transition: transform .3s, border-color .3s, box-shadow .3s;
}

.cfw .wf:hover {
  transform: translateY(-4px);
  border-color: #ddd6fe;
  box-shadow: 0 20px 40px rgba(124,58,237,.1);
}

.cfw .wf-corner {
  position: absolute;
  right: 0;
  top: 0;
  width: 112px;
  height: 112px;
  border-bottom-left-radius: 100%;
  background: linear-gradient(to bottom left, #f5f3ff, transparent);
}

.cfw .wf-top {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}

.cfw .wf-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 12px;
  color: #6d28d9;
  background: linear-gradient(135deg, #ede9fe, #dbeafe);
}

.cfw .badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .04em;
  text-transform: uppercase;
}

.cfw .badge i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.cfw .badge-on {
  color: #047857;
  background: #ecfdf5;
}

.cfw .badge-on i {
  background: #10b981;
}

.cfw .badge-off {
  color: var(--slate);
  background: #f1f5f9;
}

.cfw .badge-off i {
  background: #94a3b8;
}

.cfw .wf-body {
  position: relative;
  min-width: 0;
  margin-top: 24px;
}

.cfw .wf-body h4 {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.cfw .wf:hover .wf-body h4 {
  color: #6d28d9;
}

.cfw .wf-body p {
  min-height: 48px;
  margin-top: 8px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--slate);
  overflow-wrap: anywhere;
  word-break: break-word;
}

.cfw .wf-steps-preview {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
  width: 100%;
  margin-top: 18px;
  padding: 14px;
  border: 1px solid #ede9fe;
  border-radius: 12px;
  background: #fcfbff;
}

.cfw .wf-steps-title {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 800;
  color: #6d28d9;
}

.cfw .wf-step-preview {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  min-width: 0;
  font-size: 12px;
  color: #475569;
  line-height: 1.5;
}

.cfw .wf-step-preview span:last-child {
  min-width: 0;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.cfw .wf-step-preview-number {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: #ede9fe;
  color: #6d28d9;
  font-size: 10px;
  font-weight: 800;
}

.cfw .wf-no-steps {
  font-size: 12px;
  color: #94a3b8;
}

.cfw .wf-foot {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #f1f5f9;
}

.cfw .wf-foot small {
  min-width: 0;
  font-size: 12px;
  font-weight: 500;
  color: #94a3b8;
  overflow-wrap: anywhere;
}

.cfw .actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.cfw .act {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 10px;
  transition: all .2s;
}

.cfw .act:disabled {
  opacity: .45;
  cursor: not-allowed;
  transform: none;
}

.cfw .act-edit {
  color: #2563eb;
  background: #eff6ff;
}

.cfw .act-edit:hover {
  background: #dbeafe;
}

.cfw .act-del {
  color: #ef4444;
  background: #fef2f2;
}

.cfw .act-del:hover {
  background: #fee2e2;
}

.cfw .act-run {
  color: #fff;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  box-shadow: 0 4px 10px rgba(124,58,237,.2);
}

.cfw .act-run:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 7px 14px rgba(124,58,237,.3);
}

/* Footer */

.cfw .foot {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  margin-top: 48px;
  padding: 28px 0;
  border-top: 1px solid var(--line);
  font-size: 12px;
  color: #94a3b8;
}

.cfw .foot p:last-child {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cfw .foot i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
}

/* Responsive */

@media (max-width: 1023px) {
  .cfw .side {
    transform: translateX(-100%);
    visibility: hidden;
    transition: transform .25s ease, visibility .25s ease;
    box-shadow: 12px 0 35px rgba(15,23,42,.12);
  }

  .cfw .side.mobile-open {
    transform: translateX(0);
    visibility: visible;
  }

  .cfw .side-close {
    display: flex;
  }

  .cfw .main {
    margin-left: 0;
    width: 100%;
  }
}

@media (min-width: 640px) {
  .cfw .top { padding: 0 32px; }
  .cfw .page { padding: 32px; }
  .cfw .user-text { display: block; }
  .cfw .heading h2 { font-size: 36px; }
  .cfw .heading p { font-size: 16px; }
  .cfw .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cfw .list-head { flex-direction: row; align-items: center; }
  .cfw .toolbar { flex-direction: row; }
  .cfw .filters button { flex: none; padding-left: 16px; padding-right: 16px; }
  .cfw .foot { flex-direction: row; align-items: center; }
}

@media (min-width: 768px) {
  .cfw .heading { flex-direction: row; align-items: center; }
  .cfw .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (min-width: 1024px) {
  .cfw .mobile-menu-btn,
  .cfw .side-close,
  .cfw .mobile-overlay {
    display: none !important;
  }

  .cfw .side {
    transform: none;
    visibility: visible;
  }

  .cfw .main {
    margin-left: 256px;
    width: calc(100% - 256px);
  }

  .cfw .top { padding: 0 40px; }
  .cfw .page { padding: 40px; }
}

@media (min-width: 1280px) {
  .cfw .stats,
  .cfw .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .cfw,
  .cfw .main,
  .cfw .page,
  .cfw .list,
  .cfw .grid,
  .cfw .wf {
    min-width: 0;
    width: 100%;
    max-width: 100%;
  }

  .cfw .page {
    padding: 22px 14px;
    overflow-x: clip;
  }

  .cfw .grid {
    grid-template-columns: minmax(0, 1fr) !important;
    gap: 16px;
  }

  .cfw .wf {
    padding: 16px;
    transform: none !important;
  }

  .cfw .wf-top {
    flex-wrap: wrap;
  }

  .cfw .wf-body {
    margin-top: 18px;
  }

  .cfw .wf-body h4 {
    font-size: 17px;
  }

  .cfw .wf-body p {
    min-height: 0;
    font-size: 13px;
  }

  .cfw .wf-steps-preview {
    padding: 12px;
    overflow: hidden;
  }

  .cfw .wf-foot {
    align-items: flex-start;
    flex-direction: column;
  }

  .cfw .actions {
    align-self: flex-end;
  }

  .cfw .heading h2 {
    font-size: 27px;
  }

  .cfw .heading p {
    font-size: 13px;
  }

  .cfw .heading > .btn-grad {
    width: 100%;
  }

  .cfw .top {
    height: 68px;
    padding: 0 14px;
  }

  .cfw .crumb {
    font-size: 13px;
    gap: 6px;
  }

  .cfw .filters button {
    padding: 8px 9px;
    font-size: 11px;
  }

  .cfw .search {
    width: 100%;
  }

  .cfw .filters {
    width: 100%;
  }

  .cfw .empty {
    padding: 40px 16px;
  }
}

@media (max-width: 600px) {
  .cfw .form-modal-overlay {
    padding: 10px;
  }

  .cfw .form-modal {
    max-height: calc(100vh - 20px);
    border-radius: 14px;
  }

  .cfw .form-modal .form-card {
    border-radius: 14px;
  }

  .cfw .form-modal .form-head,
  .cfw .form-modal form {
    padding: 16px;
  }

  .cfw .steps-section {
    padding: 15px;
  }

  .cfw .step-card {
    padding: 12px;
    gap: 9px;
  }

  .cfw .form-actions {
    flex-direction: column;
  }

  .cfw .form-actions button {
    width: 100%;
  }
}

@media (max-width: 380px) {
  .cfw .page {
    padding-left: 12px;
    padding-right: 12px;
  }

  .cfw .wf {
    padding: 13px;
  }

  .cfw .actions {
    gap: 6px;
  }

  .cfw .act {
    width: 34px;
    height: 34px;
  }

  .cfw .wf-steps-preview {
    padding: 10px;
  }

  .cfw .filters button {
    padding: 8px 7px;
    font-size: 10px;
  }
}
`;

/* ============================================================
   HELPERS
============================================================ */

const createEmptyStep = () => ({
  type: "LOG",
  message: "",
  method: "GET",
  url: "",
  headersText: "{}",
  body: "",
});

const getWorkflowSteps = (workflow) => {
  const savedSteps = workflow?.workflowSteps;

  if (Array.isArray(savedSteps)) return savedSteps;

  if (typeof savedSteps === "string") {
    try {
      const parsed = JSON.parse(savedSteps);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
};

const normalizeStep = (step = {}) => ({
  type: String(step.type || "LOG").toUpperCase(),
  message: step.message || "",
  method: String(step.method || "GET").toUpperCase(),
  url: step.url || "",
  headersText:
    typeof step.headers === "string"
      ? step.headers
      : JSON.stringify(step.headers || {}, null, 2),
  body: step.body || "",
});

/* ============================================================
   WORKFLOWS PAGE
============================================================ */

function Workflows() {
  const navigate = useNavigate();
  const user = JSON.parse(
    localStorage.getItem("cloudforge_user") || "{}"
  );

  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("ACTIVE");
  const [steps, setSteps] = useState([]);

  const [saving, setSaving] = useState(false);
  const [executingId, setExecutingId] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  /* Load workflows */

  const fetchWorkflows = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/workflows");

      setWorkflows(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load workflows. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkflows();
  }, []);

  /* Search and filter */

  const filteredWorkflows = useMemo(() => {
    return workflows.filter((workflow) => {
      const workflowName = (workflow.name || "").toLowerCase();
      const workflowDescription = (
        workflow.description || ""
      ).toLowerCase();

      const searchTerm = search.toLowerCase();

      const matchesSearch =
        workflowName.includes(searchTerm) ||
        workflowDescription.includes(searchTerm);

      const matchesFilter =
        filter === "ALL" || workflow.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [workflows, search, filter]);

  const activeCount = workflows.filter(
    (item) => item.status === "ACTIVE"
  ).length;

  const inactiveCount = workflows.filter(
    (item) => item.status === "INACTIVE"
  ).length;

  /* Reset form */

  const resetForm = () => {
    setName("");
    setDescription("");
    setStatus("ACTIVE");
    setSteps([]);
    setEditingId(null);
    setShowForm(false);
  };

  /* Workflow step actions */

  const addStep = () => {
    setSteps((currentSteps) => [
      ...currentSteps,
      createEmptyStep(),
    ]);
  };

  const updateStepField = (index, field, value) => {
    setSteps((currentSteps) =>
      currentSteps.map((step, stepIndex) =>
        stepIndex === index
          ? { ...step, [field]: value }
          : step
      )
    );
  };

  const removeStep = (index) => {
    setSteps((currentSteps) =>
      currentSteps.filter(
        (_, stepIndex) => stepIndex !== index
      )
    );
  };

  /* Create / update workflow */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Workflow name is required.");
      return;
    }

    let preparedSteps;

    try {
      preparedSteps = steps.map((step, index) => {
        if (step.type === "LOG") {
          if (!step.message.trim()) {
            throw new Error(
              `Please enter a log message for step ${index + 1}.`
            );
          }

          return {
            type: "LOG",
            message: step.message.trim(),
          };
        }

        if (step.type === "HTTP_REQUEST") {
          if (!step.url.trim()) {
            throw new Error(
              `Please enter a URL for HTTP Request step ${index + 1}.`
            );
          }

          let parsedUrl;

          try {
            parsedUrl = new URL(step.url.trim());
          } catch {
            throw new Error(
              `Please enter a valid URL for HTTP Request step ${index + 1}.`
            );
          }

          if (
            !["http:", "https:"].includes(parsedUrl.protocol)
          ) {
            throw new Error(
              "HTTP Request URL must start with http:// or https://."
            );
          }

          let headers = {};

          if (step.headersText.trim()) {
            headers = JSON.parse(step.headersText);

            if (
              headers === null ||
              Array.isArray(headers) ||
              typeof headers !== "object"
            ) {
              throw new Error(
                `Headers for step ${index + 1} must be a JSON object.`
              );
            }
          }

          return {
            type: "HTTP_REQUEST",
            method: step.method || "GET",
            url: step.url.trim(),
            headers,
            body: step.body || "",
          };
        }

        throw new Error(
          `Unsupported action type in step ${index + 1}.`
        );
      });
    } catch (validationError) {
      setError(
        validationError.message ||
        "Please check your workflow steps."
      );
      return;
    }

    const workflowData = {
      name: name.trim(),
      description: description.trim(),
      status,
      workflowSteps: preparedSteps,
    };

    try {
      setSaving(true);
      setError("");
      setMessage("");

      if (editingId) {
        await api.put(
          `/workflows/${editingId}`,
          workflowData
        );

        setMessage("Workflow updated successfully!");
      } else {
        await api.post("/workflows", workflowData);

        setMessage("Workflow created successfully!");
      }

      resetForm();
      await fetchWorkflows();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save workflow."
      );
    } finally {
      setSaving(false);
    }
  };

  /* Edit workflow */

  const handleEdit = (workflow) => {
    setEditingId(workflow.id);
    setName(workflow.name || "");
    setDescription(workflow.description || "");
    setStatus(workflow.status || "ACTIVE");

    const savedSteps = getWorkflowSteps(workflow);

    setSteps(
      savedSteps.map((step) => normalizeStep(step))
    );

    setShowForm(true);
    setMessage("");
    setError("");
    setMobileMenuOpen(false);
  };

  /* Delete workflow */

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this workflow?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await api.delete(`/workflows/${id}`);

      setMessage("Workflow deleted successfully!");

      await fetchWorkflows();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete workflow."
      );
    }
  };

  /* Execute workflow */

  const handleExecute = async (workflow) => {
    if (workflow.status !== "ACTIVE") {
      setError("Only active workflows can be executed.");
      return;
    }

    try {
      setExecutingId(workflow.id);
      setError("");
      setMessage("");

      const response = await api.post(
        `/workflows/${workflow.id}/execute`
      );

      const executionStatus = response.data?.status;

      if (executionStatus === "FAILED") {
        setError(
          response.data?.error ||
          "Workflow execution failed. Check the execution logs."
        );
      } else {
        setMessage(
          `Workflow "${workflow.name}" executed successfully!`
        );
      }

      console.log(
        "Workflow execution response:",
        response.data
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Workflow execution failed. Please check the backend."
      );
    } finally {
      setExecutingId(null);
    }
  };

  /* Page actions */

  const isFiltered =
    Boolean(search) || filter !== "ALL";

  const openCreateForm = () => {
    resetForm();
    setShowForm(true);
    setError("");
    setMessage("");
    setMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  /* Render */

  return (
    <div className="cfw">
      <style>{CSS}</style>

      {/* Mobile overlay */}

      {mobileMenuOpen && (
        <button
          type="button"
          className="mobile-overlay"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`side ${
          mobileMenuOpen ? "mobile-open" : ""
        }`}
      >
        <div className="side-logo">
          <div className="logo-icon">
            <Zap size={22} fill="currentColor" />
          </div>

          <div>
            <span className="logo-text">
              CloudForge<span className="accent"> AI</span>
            </span>
          </div>

          <button
            type="button"
            className="side-close"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
          >
            <X size={20} />
          </button>
        </div>

        <div className="side-body">
          <p className="side-label">Workspace</p>

          <button
            type="button"
            onClick={() => {
              closeMobileMenu();
              navigate("/dashboard");
            }}
            className="nav-item nav-link"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            type="button"
            onClick={closeMobileMenu}
            className="nav-item nav-active"
          >
            <Workflow size={19} />
            Workflows
            <span className="count">
              {workflows.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              closeMobileMenu();
              navigate("/executions");
            }}
            className="nav-item nav-link"
          >
            <Activity size={19} />
            Executions
          </button>
        </div>
      </aside>

      {/* Main content */}

      <main className="main">
        {/* Top header */}

        <header className="top">
          <div className="top-left">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              onClick={() =>
                setMobileMenuOpen((open) => !open)
              }
            >
              {mobileMenuOpen ? (
                <X size={21} />
              ) : (
                <Menu size={21} />
              )}
            </button>

            <button
              type="button"
              className="back-btn"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft size={18} />
              Back
            </button>

            <div className="top-title">
              <span className="crumb-label">Workspace /</span>
              <h2>Workflows</h2>
            </div>
          </div>

          <div className="top-right">
            <div className="user">
              <div className="user-text">
                <b>{user.name || "User"}</b>
                <small>{user.email || "CloudForge Account"}</small>
              </div>
              <div className="avatar">
                <Zap size={20} />
              </div>
            </div>
          </div>
        </header>

        <div className="page">
          {/* Heading */}

          <section className="heading">
            <div>
              <div className="tag">
                <Sparkles size={13} />
                Automation workspace
              </div>

              <h2>
                My Workflows<span className="accent">.</span>
              </h2>

              <p>
                Manage your automation workflows, organize your
                tasks and keep everything running smoothly.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateForm}
              className="btn-grad"
            >
              <Plus size={19} />
              Create Workflow
            </button>
          </section>

          {/* Success message */}

          {message && (
            <div className="alert alert-ok">
              <CheckCircle2 size={19} />
              <span>{message}</span>

              <button
                type="button"
                aria-label="Dismiss success message"
                onClick={() => setMessage("")}
              >
                <X size={17} />
              </button>
            </div>
          )}

          {/* Error message */}

          {error && (
            <div className="alert alert-err">
              <CircleHelp size={19} />
              <span>{error}</span>

              <button
                type="button"
                aria-label="Dismiss error message"
                onClick={() => setError("")}
              >
                <X size={17} />
              </button>
            </div>
          )}

          {/* Statistics */}

          <section className="stats">
            <div className="stat">
              <div className="stat-top">
                <div className="stat-icon tone-violet">
                  <Workflow size={22} />
                </div>
                <span>Total</span>
              </div>

              <p className="num">{workflows.length}</p>
              <p className="lbl">Total workflows</p>
            </div>

            <div className="stat">
              <div className="stat-top">
                <div className="stat-icon tone-emerald">
                  <CheckCircle2 size={22} />
                </div>
                <span className="g">Active</span>
              </div>

              <p className="num">{activeCount}</p>
              <p className="lbl">Active workflows</p>
            </div>

            <div className="stat">
              <div className="stat-top">
                <div className="stat-icon tone-amber">
                  <Clock3 size={22} />
                </div>
                <span className="a">Paused</span>
              </div>

              <p className="num">{inactiveCount}</p>
              <p className="lbl">Inactive workflows</p>
            </div>
          </section>

          {/* Create / Edit modal */}

          {showForm && (
            <div
              className="form-modal-overlay"
              onMouseDown={(e) => {
                if (
                  e.target === e.currentTarget &&
                  !saving
                ) {
                  resetForm();
                }
              }}
            >
              <div
                className="form-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="workflow-form-title"
              >
                <section className="form-card">
                  <div className="form-head">
                    <div>
                      <h3 id="workflow-form-title">
                        {editingId
                          ? "Edit workflow"
                          : "Create new workflow"}
                      </h3>

                      <p>
                        Configure your workflow details and
                        execution steps.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="x-btn"
                      aria-label="Close workflow form"
                      disabled={saving}
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <form onSubmit={handleSubmit}>
                    {/* Workflow name */}

                    <div>
                      <label htmlFor="workflow-name">
                        Workflow name
                      </label>

                      <input
                        id="workflow-name"
                        type="text"
                        value={name}
                        onChange={(e) =>
                          setName(e.target.value)
                        }
                        placeholder="e.g. Customer onboarding automation"
                        className="input"
                        required
                      />
                    </div>

                    {/* Description */}

                    <div>
                      <label htmlFor="workflow-description">
                        Description
                      </label>

                      <textarea
                        id="workflow-description"
                        value={description}
                        onChange={(e) =>
                          setDescription(e.target.value)
                        }
                        placeholder="Describe what this workflow is designed to do..."
                        rows={4}
                        className="input"
                      />
                    </div>

                    {/* Status */}

                    <div>
                      <label htmlFor="workflow-status">
                        Workflow status
                      </label>

                      <select
                        id="workflow-status"
                        value={status}
                        onChange={(e) =>
                          setStatus(e.target.value)
                        }
                        className="input"
                      >
                        <option value="ACTIVE">Active</option>
                        <option value="INACTIVE">Inactive</option>
                      </select>
                    </div>

                    {/* Workflow steps builder */}

                    <section className="steps-section">
                      <div className="steps-heading">
                        <div>
                          <h4>
                            <ListOrdered size={19} />
                            Workflow Steps
                          </h4>

                          <p>
                            Add the actions that should run when
                            this workflow executes.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={addStep}
                          className="step-add"
                        >
                          <Plus size={16} />
                          Add step
                        </button>
                      </div>

                      <div className="steps-info">
                        <Info size={16} />

                        <span>
                          Supported actions: LOG writes a message
                          to the execution log. HTTP REQUEST sends
                          an HTTP request to your configured URL.
                        </span>
                      </div>

                      {steps.length === 0 ? (
                        <div className="step-empty">
                          <div className="step-empty-icon">
                            <MessageSquare size={20} />
                          </div>

                          <h5>No workflow steps added</h5>

                          <p>
                            Add your first action to define what
                            this workflow does.
                          </p>
                        </div>
                      ) : (
                        <div className="steps-list">
                          {steps.map((step, index) => (
                            <div
                              className="step-card"
                              key={index}
                            >
                              <div className="step-number">
                                {index + 1}
                              </div>

                              <div className="step-content">
                                <div className="step-top">
                                  <span className="step-type">
                                    {step.type === "HTTP_REQUEST" ? (
                                      <>
                                        <Zap size={13} />
                                        HTTP REQUEST
                                      </>
                                    ) : (
                                      <>
                                        <MessageSquare size={13} />
                                        LOG ACTION
                                      </>
                                    )}
                                  </span>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeStep(index)
                                    }
                                    className="step-remove"
                                    title="Remove step"
                                    aria-label={`Remove step ${index + 1}`}
                                  >
                                    <Trash2 size={15} />
                                  </button>
                                </div>

                                <label
                                  htmlFor={`step-type-${index}`}
                                >
                                  Action type
                                </label>

                                <select
                                  id={`step-type-${index}`}
                                  className="input"
                                  value={step.type}
                                  onChange={(e) =>
                                    updateStepField(
                                      index,
                                      "type",
                                      e.target.value
                                    )
                                  }
                                >
                                  <option value="LOG">
                                    LOG - Write to execution log
                                  </option>

                                  <option value="HTTP_REQUEST">
                                    HTTP Request - Call an API
                                  </option>
                                </select>

                                {step.type === "LOG" ? (
                                  <div style={{ marginTop: 16 }}>
                                    <label
                                      htmlFor={`step-message-${index}`}
                                    >
                                      Log message
                                    </label>

                                    <textarea
                                      id={`step-message-${index}`}
                                      className="input"
                                      rows={2}
                                      value={step.message}
                                      onChange={(e) =>
                                        updateStepField(
                                          index,
                                          "message",
                                          e.target.value
                                        )
                                      }
                                      placeholder="e.g. Customer onboarding started successfully"
                                      required
                                    />
                                  </div>
                                ) : (
                                  <div
                                    style={{
                                      display: "grid",
                                      gap: 14,
                                      marginTop: 16,
                                      minWidth: 0,
                                    }}
                                  >
                                    {/* HTTP method */}

                                    <div>
                                      <label
                                        htmlFor={`step-method-${index}`}
                                      >
                                        HTTP method
                                      </label>

                                      <select
                                        id={`step-method-${index}`}
                                        className="input"
                                        value={step.method}
                                        onChange={(e) =>
                                          updateStepField(
                                            index,
                                            "method",
                                            e.target.value
                                          )
                                        }
                                      >
                                        {[
                                          "GET",
                                          "POST",
                                          "PUT",
                                          "PATCH",
                                          "DELETE",
                                        ].map((method) => (
                                          <option
                                            key={method}
                                            value={method}
                                          >
                                            {method}
                                          </option>
                                        ))}
                                      </select>
                                    </div>

                                    {/* Request URL */}

                                    <div>
                                      <label
                                        htmlFor={`step-url-${index}`}
                                      >
                                        Request URL
                                      </label>

                                      <input
                                        id={`step-url-${index}`}
                                        className="input"
                                        type="url"
                                        value={step.url}
                                        onChange={(e) =>
                                          updateStepField(
                                            index,
                                            "url",
                                            e.target.value
                                          )
                                        }
                                        placeholder="https://api.example.com/users"
                                        required
                                      />
                                    </div>

                                    {/* Headers */}

                                    <div>
                                      <label
                                        htmlFor={`step-headers-${index}`}
                                      >
                                        Headers (JSON format)
                                      </label>

                                      <textarea
                                        id={`step-headers-${index}`}
                                        className="input"
                                        rows={4}
                                        value={step.headersText}
                                        onChange={(e) =>
                                          updateStepField(
                                            index,
                                            "headersText",
                                            e.target.value
                                          )
                                        }
                                        placeholder={'{\n  "Content-Type": "application/json"\n}'}
                                        spellCheck="false"
                                      />

                                      <p
                                        style={{
                                          marginTop: 6,
                                          fontSize: 12,
                                          color: "#64748b",
                                        }}
                                      >
                                        Optional. Enter headers as
                                        a valid JSON object.
                                      </p>
                                    </div>

                                    {/* Request body */}

                                    <div>
                                      <label
                                        htmlFor={`step-body-${index}`}
                                      >
                                        Request body
                                      </label>

                                      <textarea
                                        id={`step-body-${index}`}
                                        className="input"
                                        rows={5}
                                        value={step.body}
                                        onChange={(e) =>
                                          updateStepField(
                                            index,
                                            "body",
                                            e.target.value
                                          )
                                        }
                                        placeholder={'{\n  "name": "CloudForge AI"\n}'}
                                      />

                                      <p
                                        style={{
                                          marginTop: 6,
                                          fontSize: 12,
                                          color: "#64748b",
                                        }}
                                      >
                                        Optional. Usually used with
                                        POST, PUT or PATCH requests.
                                      </p>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </section>

                    {/* Form actions */}

                    <div className="form-actions">
                      <button
                        type="submit"
                        disabled={saving}
                        className="btn-grad"
                      >
                        {saving
                          ? "Saving..."
                          : editingId
                            ? "Update workflow"
                            : "Create workflow"}
                      </button>

                      <button
                        type="button"
                        onClick={resetForm}
                        className="btn-cancel"
                        disabled={saving}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </section>
              </div>
            </div>
          )}

          {/* Workflow list */}

          <section className="list">
            <div className="list-head">
              <div>
                <h3>All workflows</h3>

                <p>
                  {filteredWorkflows.length} workflow
                  {filteredWorkflows.length !== 1 ? "s" : ""} found
                </p>
              </div>

              <button
                type="button"
                onClick={fetchWorkflows}
                disabled={loading}
                className="btn-outline"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "spin" : ""}
                />
                Refresh
              </button>
            </div>

            {/* Search and filters */}

            <div className="toolbar">
              <div className="search">
                <Search size={18} />

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search workflows..."
                  aria-label="Search workflows"
                />
              </div>

              <div className="filters">
                {["ALL", "ACTIVE", "INACTIVE"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setFilter(item)}
                    className={filter === item ? "on" : ""}
                  >
                    {item === "ALL"
                      ? "All"
                      : item === "ACTIVE"
                        ? "Active"
                        : "Inactive"}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Loading state */}

          {loading ? (
            <div className="grid">
              {[1, 2, 3].map((item) => (
                <div key={item} className="skeleton">
                  <div
                    style={{
                      height: 44,
                      width: 44,
                      borderRadius: 12,
                    }}
                  />

                  <div
                    style={{
                      height: 16,
                      width: "66%",
                      marginTop: 20,
                    }}
                  />

                  <div
                    style={{
                      height: 12,
                      width: "100%",
                      marginTop: 12,
                    }}
                  />

                  <div
                    style={{
                      height: 12,
                      width: "50%",
                      marginTop: 12,
                    }}
                  />
                </div>
              ))}
            </div>
          ) : filteredWorkflows.length === 0 ? (
            /* Empty state */

            <div className="empty">
              <div className="empty-icon tone-violet">
                {isFiltered ? (
                  <Search size={28} />
                ) : (
                  <Workflow size={30} />
                )}
              </div>

              <h3>
                {isFiltered
                  ? "No matching workflows"
                  : "Your workspace is waiting"}
              </h3>

              <p>
                {isFiltered
                  ? "Try changing your search or filter to find a workflow."
                  : "You haven't created any workflows yet. Start building your first automation and organize your work in one place."}
              </p>

              {!search && filter === "ALL" && (
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="btn-solid"
                >
                  <Plus size={18} />
                  Create your first workflow
                </button>
              )}
            </div>
          ) : (
            /* Workflow cards */

            <div className="grid">
              {filteredWorkflows.map((workflow) => {
                const workflowSteps =
                  getWorkflowSteps(workflow);

                return (
                  <article
                    key={workflow.id}
                    className="wf"
                  >
                    <div className="wf-corner" />

                    <div className="wf-top">
                      <div className="wf-icon">
                        <Workflow size={23} />
                      </div>

                      <span
                        className={`badge ${
                          workflow.status === "ACTIVE"
                            ? "badge-on"
                            : "badge-off"
                        }`}
                      >
                        <i />
                        {workflow.status}
                      </span>
                    </div>

                    <div className="wf-body">
                      <h4>{workflow.name}</h4>

                      <p>
                        {workflow.description ||
                          "No description provided for this workflow."}
                      </p>
                    </div>

                    {/* Step preview */}

                    <div className="wf-steps-preview">
                      <div className="wf-steps-title">
                        <ListOrdered size={15} />
                        Workflow Steps ({workflowSteps.length})
                      </div>

                      {workflowSteps.length > 0 ? (
                        workflowSteps.map((step, index) => (
                          <div
                            className="wf-step-preview"
                            key={index}
                          >
                            <span className="wf-step-preview-number">
                              {index + 1}
                            </span>

                            <span>
                              {step.type === "HTTP_REQUEST"
                                ? `${step.method || "GET"} ${step.url || "No URL configured"}`
                                : step.message || "No message"}
                            </span>
                          </div>
                        ))
                      ) : (
                        <p className="wf-no-steps">
                          No steps added yet.
                        </p>
                      )}
                    </div>

                    {/* Card footer */}

                    <div className="wf-foot">
                      <small>
                        Workflow #{workflow.id}
                        {" · "}
                        {workflowSteps.length} steps
                      </small>

                      <div className="actions">
                        <button
                          type="button"
                          onClick={() =>
                            handleExecute(workflow)
                          }
                          disabled={
                            executingId !== null ||
                            workflow.status !== "ACTIVE"
                          }
                          title={
                            workflow.status !== "ACTIVE"
                              ? "Activate this workflow before executing"
                              : "Execute workflow"
                          }
                          aria-label={`Execute ${workflow.name}`}
                          className="act act-run"
                        >
                          {executingId === workflow.id ? (
                            <RefreshCw
                              size={16}
                              className="spin"
                            />
                          ) : (
                            <Play
                              size={16}
                              fill="currentColor"
                            />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(workflow)
                          }
                          disabled={executingId !== null}
                          title="Edit workflow"
                          aria-label={`Edit ${workflow.name}`}
                          className="act act-edit"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(workflow.id)
                          }
                          disabled={executingId !== null}
                          title="Delete workflow"
                          aria-label={`Delete ${workflow.name}`}
                          className="act act-del"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Footer */}

          <footer className="foot">
            <p>
              © {new Date().getFullYear()} CloudForge AI.
              Built for smarter automation.
            </p>

            <p>
              <i />
              Workspace connected
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Workflows;
