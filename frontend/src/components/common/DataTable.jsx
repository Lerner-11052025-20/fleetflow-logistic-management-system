import { ChevronRight, MoreHorizontal } from 'lucide-react';
import StatusPill from './StatusPill';

const DataTable = ({ columns, data, loading, onRowClick }) => {
    if (loading) {
        return (
            <div className="glass-card rounded-[2rem] overflow-hidden">
                <div className="p-6 border-b border-white/5 bg-white/[0.02]">
                    <div className="h-6 w-32 bg-white/5 rounded animate-pulse"></div>
                </div>
                <div className="p-0">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex gap-4 p-6 border-b border-white/5 items-center">
                            {[1, 2, 3, 4, 5].map((j) => (
                                <div key={j} className="h-4 flex-1 bg-white/5 rounded animate-pulse" style={{ animationDelay: `${i * 100 + j * 50}ms` }}></div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="glass-card rounded-[2rem] overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/[0.02] border-b border-white/5">
                            {columns.map((col) => (
                                <th key={col.key} className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                    {col.label}
                                </th>
                            ))}
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, idx) => (
                            <tr
                                key={row.id || idx}
                                onClick={() => onRowClick?.(row)}
                                className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group cursor-pointer"
                            >
                                {columns.map((col) => (
                                    <td key={col.key} className="px-6 py-4">
                                        {col.render ? col.render(row) : (
                                            <span className="text-sm text-slate-300 font-medium">
                                                {row[col.key]}
                                            </span>
                                        )}
                                    </td>
                                ))}
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1.5 text-slate-500 hover:text-white hover:bg-white/5 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                                            <MoreHorizontal size={16} />
                                        </button>
                                        <ChevronRight size={16} className="text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {data.length === 0 && (
                <div className="py-20 text-center">
                    <p className="text-slate-500 text-sm">No operational data found matching filters.</p>
                </div>
            )}

            {/* Simple Pagination Mockup */}
            <div className="px-6 py-4 bg-white/[0.01] flex items-center justify-between border-t border-white/5">
                <p className="text-xs text-slate-500">Showing <span className="text-slate-300">1-10</span> of <span className="text-slate-300">{data.length}</span> entries</p>
                <div className="flex gap-2">
                    <button className="p-2 text-slate-500 hover:text-white disabled:opacity-30" disabled>Previous</button>
                    <button className="p-2 text-blue-400 hover:text-blue-300">Next</button>
                </div>
            </div>
        </div>
    );
};

export default DataTable;
