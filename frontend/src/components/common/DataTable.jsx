import { useState, useRef, useEffect, memo } from 'react';
import { MoreHorizontal, Download, FileText, Table2, CheckCircle2, ChevronDown } from 'lucide-react';

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
const getCellText = (col, row) => {
    if (col.key === 'actions') return '';
    if (col.exportValue) return col.exportValue(row) ?? '';
    const raw = row[col.key];
    if (raw === null || raw === undefined) return '';
    if (typeof raw === 'object') return JSON.stringify(raw);
    return String(raw);
};

const exportCSV = (columns, data, fileName) => {
    const exportCols = columns.filter(c => c.key !== 'actions');
    const header = exportCols.map(c => `"${c.label}"`).join(',');
    const rows = data.map(row =>
        exportCols.map(col => `"${getCellText(col, row).replace(/"/g, '""')}"`).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    triggerDownload(blob, `${fileName}.csv`);
};

const exportExcel = (columns, data, fileName) => {
    const exportCols = columns.filter(c => c.key !== 'actions');
    const head = exportCols.map(c => `<th>${c.label}</th>`).join('');
    const body = data.map(row =>
        `<tr>${exportCols.map(col => `<td>${getCellText(col, row)}</td>`).join('')}</tr>`
    ).join('');
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office"
        xmlns:x="urn:schemas-microsoft-com:office:excel"
        xmlns="http://www.w3.org/TR/REC-html40">
        <head><meta charset="UTF-8"></head>
        <body><table border="1">${head}${body}</table></body></html>`;
    const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    triggerDownload(blob, `${fileName}.xls`);
};

const triggerDownload = (blob, name) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

/* ─────────────────────────────────────────────
   Export Capsule
───────────────────────────────────────────── */
const ExportCapsule = ({ columns, data, fileName, onSuccess }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handle = (type) => {
        setOpen(false);
        if (type === 'csv') exportCSV(columns, data, fileName);
        else exportExcel(columns, data, fileName);
        onSuccess(type);
    };

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(v => !v)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-all group active:scale-95"
            >
                <Download size={13} className="group-hover:-translate-y-0.5 transition-transform" />
                <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Extract Data</span>
                <ChevronDown size={11} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <div className="absolute bottom-full mb-2 right-0 w-48 bg-[#1e293b] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-bottom-2 duration-150">
                    {/* CSV */}
                    <button
                        onClick={() => handle('csv')}
                        className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-white/5 transition-colors group border-b border-white/5"
                    >
                        <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                            <FileText size={13} className="text-blue-400" />
                        </div>
                        <div>
                            <p className="text-[11px] font-black text-white uppercase tracking-wider">CSV File</p>
                            <p className="text-[9px] text-slate-500 font-medium mt-0.5">Comma-separated values</p>
                        </div>
                    </button>

                    {/* Excel */}
                    <button
                        onClick={() => handle('excel')}
                        className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-white/5 transition-colors group"
                    >
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                            <Table2 size={13} className="text-emerald-400" />
                        </div>
                        <div>
                            <p className="text-[11px] font-black text-white uppercase tracking-wider">Excel Sheet</p>
                            <p className="text-[9px] text-slate-500 font-medium mt-0.5">Microsoft Excel (.xls)</p>
                        </div>
                    </button>
                </div>
            )}
        </div>
    );
};

/* ─────────────────────────────────────────────
   DataTable
───────────────────────────────────────────── */
const DataTable = ({
    columns,
    data,
    loading,
    onRowClick,
    emptyMessage = 'No assets detected in this sector.',
    exportFileName = 'fleet-export',
}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [exportToast, setExportToast] = useState(null);
    const itemsPerPage = 8;

    const showExportToast = (type) => {
        setExportToast(type);
        setTimeout(() => setExportToast(null), 3000);
    };

    /* ── Loading skeleton ── */
    if (loading) {
        return (
            <div className="overflow-hidden">
                <div className="px-6 py-5 border-b border-white/5 bg-white/[0.02] flex gap-6">
                    {columns.map((_, i) => (
                        <div key={i} className="h-3 flex-1 bg-white/5 rounded-xl animate-pulse" style={{ animationDelay: `${i * 60}ms` }} />
                    ))}
                </div>
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="px-6 py-5 border-b border-white/[0.04] flex gap-6 items-center">
                        {columns.map((_, j) => (
                            <div key={j} className="h-4 flex-1 bg-white/[0.04] rounded-lg animate-pulse" style={{ animationDelay: `${i * 100 + j * 50}ms` }} />
                        ))}
                    </div>
                ))}
            </div>
        );
    }

    const totalItems = data.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
    const currentData = data.slice(startIndex, endIndex);

    return (
        <div className="overflow-hidden relative">

            {/* ── Export success toast ── */}
            {exportToast && (
                <div className="fixed top-24 right-8 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl border bg-slate-900 border-emerald-500/20 text-emerald-400 animate-fade-in-up">
                    <CheckCircle2 size={17} />
                    <span className="text-[11px] font-black uppercase tracking-widest">
                        {exportToast === 'csv' ? 'CSV extracted — ready for use' : 'Excel sheet downloaded'}
                    </span>
                </div>
            )}

            {/* ── Table ── */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                        <tr className="bg-white/[0.025] border-b border-white/[0.07]">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-[0.25em] whitespace-nowrap"
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {currentData.map((row, idx) => (
                            <tr
                                key={row._id || row.id || idx}
                                onClick={() => onRowClick?.(row)}
                                className={`group border-b border-white/[0.04] transition-all duration-200
                                    ${onRowClick ? 'cursor-pointer' : ''}
                                    hover:bg-blue-500/[0.04]`}
                            >
                                {columns.map((col) => (
                                    <td key={col.key} className="px-6 py-5 align-middle">
                                        {col.render ? col.render(row) : (
                                            <span className="text-sm text-slate-200 font-semibold group-hover:text-white transition-colors">
                                                {row[col.key] ?? '—'}
                                            </span>
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ── Empty state ── */}
            {totalItems === 0 && (
                <div className="py-20 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center mx-auto mb-5">
                        <MoreHorizontal size={28} className="text-slate-600" />
                    </div>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em]">{emptyMessage}</p>
                </div>
            )}

            {/* ── Pagination + Export ── */}
            <div className="px-8 py-5 border-t border-white/[0.07] bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Left: Fleet Index + Export capsule */}
                <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Fleet Index</span>
                    <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[11px] text-white font-mono font-bold tabular-nums">
                        {totalItems > 0 ? startIndex + 1 : 0}–{endIndex}
                        <span className="text-slate-600 mx-1.5">/</span>
                        {totalItems}
                    </span>

                    {/* Divider */}
                    <div className="w-px h-4 bg-white/10" />

                    <ExportCapsule
                        columns={columns}
                        data={data}
                        fileName={exportFileName}
                        onSuccess={showExportToast}
                    />
                </div>

                {/* Right: Page controls */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="px-5 py-2 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest border border-white/5 hover:bg-white/5 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all"
                    >
                        Back
                    </button>

                    <div className="flex items-center gap-1.5">
                        {Array.from({ length: totalPages }, (_, i) => i + 1)
                            .filter(p => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
                            .reduce((acc, p, i, arr) => {
                                if (i > 0 && p - arr[i - 1] > 1) acc.push('...');
                                acc.push(p);
                                return acc;
                            }, [])
                            .map((p, i) =>
                                p === '...' ? (
                                    <span key={`e-${i}`} className="text-slate-600 text-xs px-1">···</span>
                                ) : (
                                    <button
                                        key={p}
                                        onClick={() => setCurrentPage(p)}
                                        className={`w-8 h-8 rounded-lg text-[11px] font-black transition-all ${currentPage === p
                                            ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]'
                                            : 'text-slate-500 hover:bg-white/5 hover:text-white'
                                            }`}
                                    >
                                        {p}
                                    </button>
                                )
                            )}
                    </div>

                    <button
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="px-5 py-2 rounded-xl text-[10px] font-black text-blue-400 uppercase tracking-widest border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(59,130,246,0.08)] active:scale-95"
                    >
                        Forward
                    </button>
                </div>
            </div>
        </div>
    );
};

export default memo(DataTable);
