from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..models.entities import User
from ..schemas.entities import UserResponse

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.get("/me", response_model=UserResponse)
async def get_current_user(db: AsyncSession = Depends(get_db)):
    """Returns the active user profile or default demo engineer profile."""
    result = await db.execute(select(User).limit(1))
    user = result.scalars().first()
    if not user:
        # Create default demo engineer profile
        user = User(
            id="USR-DEMO-01",
            email="lead.engineer@forge.internal",
            name="Alex Rivera",
            avatar_url="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
            is_demo=True
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)
    return user


@router.post("/demo-login", response_model=UserResponse)
async def login_demo_mode(db: AsyncSession = Depends(get_db)):
    """Logs in directly as the demo user with zero friction."""
    return await get_current_user(db)
