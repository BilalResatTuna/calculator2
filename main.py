import discord
from discord.ext import commands

intents = discord.Intents.default()
intents.message_content = True

bot=commands.Bot(command_prefix="!",intents=intents)

@bot.event
async def on_ready():
    print(f"{bot.user} bağlandı!")

@bot.command()
async def selam(ctx):
    await ctx.send("Selam! Naber?")

bot.run("")