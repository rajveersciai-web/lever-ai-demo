import sqlite3
import json
import os
from typing import List, Dict, Any, Optional

DB_PATH = os.path.join(os.path.dirname(__file__), "spatial_studio.db")

def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db() -> None:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS knowledge_chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tenant_id TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            embedding TEXT,
            metadata TEXT
        )
    """)
    conn.commit()
    
    # Check chunk count; if less than 15, re-seed with both lever and legacy chunks
    cursor.execute("SELECT COUNT(*) as count FROM knowledge_chunks")
    row = cursor.fetchone()
    if not row or row["count"] < 15:
        cursor.execute("DELETE FROM knowledge_chunks")
        seed_chunks = [
            # Lever Intelligence Chunks (12 comprehensive chunks)
            (
                "lever_core",
                "Founder Aryan Blourchian & Aerospace Pedigree",
                "Founded by Aryan Blourchian, bringing elite deep-tech expertise from Raytheon optical/satellite space hardware systems and Meta Reality Labs Project Orion AR hardware engineering. Lever builds the deterministic spatial intelligence core for aerospace and defense hardware.",
                json.dumps([0.18, 0.89, 0.35, 0.76]),
                json.dumps({"category": "pedigree", "founder": "Aryan Blourchian"})
            ),
            (
                "lever_core",
                "Edge-LLM Document AI Parsing & OCR",
                "Proprietary Edge-LLM Document AI parsing and OCR engine processes complex technical PDFs, CAD blueprints, Word documents, spreadsheets, and historical scans with 100% source provenance and exact page-line citations.",
                json.dumps([0.24, 0.82, 0.42, 0.69]),
                json.dumps({"category": "ocr", "provenance": "100%"})
            ),
            (
                "lever_core",
                "Zero-Retention Enterprise & ITAR Isolation",
                "Zero-retention enterprise architecture with rigorous ITAR isolation, cryptographically secured vector partitions, ground-truth evaluation benchmarks, and fully deterministic auditability for defense contractors.",
                json.dumps([0.20, 0.86, 0.38, 0.72]),
                json.dumps({"category": "security", "itar": "strict"})
            ),
            (
                "lever_core",
                "Deterministic Auditability & Ground-Truth Eval",
                "Guarantees 100% deterministic auditability across all engineering requirement traces, test results, and compliance verifications backed by ground-truth evaluation benchmarks.",
                json.dumps([0.22, 0.84, 0.40, 0.70]),
                json.dumps({"category": "audit", "compliance": "ground-truth"})
            ),
            (
                "aerospace_bids",
                "$161M Aerospace 2025 Bid-and-Proposal Pain Point",
                "Addresses the $161M aerospace 2025 bid-and-proposal pain point where complex hardware proposals suffer from fragmented requirements, manual spreadsheet tracking, and costly requirement drift.",
                json.dumps([0.31, 0.64, 0.82, 0.46]),
                json.dumps({"category": "bids", "contract": "Aerospace $161M"})
            ),
            (
                "aerospace_bids",
                "75% Early-Stage Hardware Cost Lock-In",
                "Over 75% of aerospace hardware lifecycle costs are locked in during the early conceptual design phase. Lever’s deterministic constraint kernel prevents costly downstream engineering re-spins.",
                json.dumps([0.29, 0.67, 0.79, 0.48]),
                json.dumps({"category": "cost", "lock_in_pct": 75})
            ),
            (
                "aerospace_bids",
                "Aerospace ARR Growth Trajectory",
                "Projected ARR growth trajectory scaling from $0.4M in 2026 to $25.6M–$88M by 2031, driven by high-ACV NewSpace satellite builders and defense primes adopting Lever's constraint engine.",
                json.dumps([0.33, 0.61, 0.85, 0.44]),
                json.dumps({"category": "arr", "trajectory_2031": "$88M"})
            ),
            (
                "aerospace_bids",
                "Defense Prime RFP & Proposal Acceleration",
                "Accelerates defense prime proposal generation by 4x, automating requirement compliance matrices, traceability verification, and cost-estimating relationships.",
                json.dumps([0.27, 0.68, 0.78, 0.50]),
                json.dumps({"category": "rfp", "acceleration": "4x"})
            ),
            (
                "optic_kernel",
                "Deterministic Physics-Aware Constraint Kernel",
                "Typed engineering graph and physics constraint propagation kernel: shifting an optical element by 1 inch deterministically recomputes coupled mass, f-number, optical thermal drift, and bill-of-materials (BOM).",
                json.dumps([0.78, 0.23, 0.58, 0.92]),
                json.dumps({"category": "physics", "kernel": "constraint_propagation"})
            ),
            (
                "optic_kernel",
                "Typed Engineering Graph & Coupled Propagation",
                "Maintains an unbroken directed acyclic graph (DAG) connecting requirements, CAD parameters, mass budgets, and manufacturing tolerances in real time.",
                json.dumps([0.74, 0.25, 0.60, 0.88]),
                json.dumps({"category": "graph", "dag": "unbroken"})
            ),
            (
                "optic_kernel",
                "Competitive Differentiation vs Legacy MBSE & Spreadsheets",
                "Comprehensive competitive differentiation against market peers: Flow Engineering $62.7M, Istari Digital $81M, Valispace/Altium $15.6M, Violet Labs $14M, and Boeing $161M proposals, replacing manual spreadsheets and legacy MBSE tools.",
                json.dumps([0.76, 0.21, 0.55, 0.90]),
                json.dumps({"category": "competition", "benchmarks": "Flow Engineering $62.7M, Istari Digital $81M, Valispace/Altium $15.6M, Violet Labs $14M, Boeing $161M"})
            ),
            (
                "optic_kernel",
                "Advanced Optical & Thermal Simulation Engine",
                "Real-time physics solvers evaluating thermal gradients, optical wavefront error, and structural stress against aerospace mission profiles instantly.",
                json.dumps([0.80, 0.20, 0.62, 0.94]),
                json.dumps({"category": "simulation", "solvers": "real_time"})
            ),
            # Legacy Tenants for test compatibility
            (
                "agentpress",
                "Vector Knowledge Index v4",
                "Primary embedding space for tenant telemetry, autonomous agent orchestration, and behavioral analytics across distributed nodes.",
                json.dumps([0.15, 0.88, 0.32, 0.74]),
                json.dumps({"category": "telemetry", "version": "4.2"})
            ),
            (
                "timple_ai",
                "Timple Neural Synthesizer",
                "Advanced spatial AI agent framework for predictive workflow automation and real-time visualization dashboards.",
                json.dumps([0.31, 0.62, 0.84, 0.45]),
                json.dumps({"category": "ai_core", "framework": "Timple-v3"})
            ),
            (
                "irukadark",
                "Irukadark Low-Latency Grid",
                "Ultra-fast edge computing mesh engineered to achieve sub-100ms micro-task execution across distributed geographic zones.",
                json.dumps([0.76, 0.21, 0.55, 0.90]),
                json.dumps({"category": "edge", "latency_target_ms": 100})
            )
        ]
        
        cursor.executemany("""
            INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
            VALUES (?, ?, ?, ?, ?)
        """, seed_chunks)
        conn.commit()
    conn.close()

def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    # Enforce strict row-level tenant isolation: WHERE tenant_id = ?
    cursor.execute("""
        SELECT id, tenant_id, title, content, embedding, metadata
        FROM knowledge_chunks
        WHERE tenant_id = ?
    """, (tenant_id.lower().strip(),))
    rows = cursor.fetchall()
    conn.close()
    
    results = []
    for r in rows:
        emb = []
        try:
            if r["embedding"]:
                emb = json.loads(r["embedding"])
        except Exception:
            emb = []
            
        meta = {}
        try:
            if r["metadata"]:
                meta = json.loads(r["metadata"])
        except Exception:
            meta = {}
            
        results.append({
            "chunk_id": r["id"],
            "tenant_id": r["tenant_id"],
            "title": r["title"],
            "content": r["content"],
            "embedding": emb,
            "metadata": meta
        })
    return results
