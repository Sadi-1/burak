import { Request, Response } from "express";
import { T } from "../libs/common";
import MemberService from "../models/Member.service";
import { MemberType } from "../libs/enums/member.enum";
import { LoginInput, MemberInput } from "../libs/types/members";
import Errors from "../libs/Errors";

const memberService = new MemberService();

const restaurantController = {} as T;
restaurantController.goHome = (req: Request, res: Response) => {
  try {
    console.log("goHome");
    res.render("Home");
    // send, json, redirect, and, render
  } catch (err) {
    console.log("Error, goHome:", err);
  }
};

restaurantController.getSignup = (req: Request, res: Response) => {
  try {
    console.log("getSignup");
    res.render("signup");
  } catch (err) {
    console.log("Error, getSignup:", err);
  }
};

restaurantController.getLogin = (req: Request, res: Response) => {
  try {
    console.log("getLogin");
    res.render("login");
  } catch (err) {
    console.log("Error, getLogin:", err);
  }
};

restaurantController.processSignup = async (req: Request, res: Response) => {
  try {
    console.log("processSignup");
    console.log("body", req.body);
    const newMember: MemberInput = req.body;
    newMember.memberType = MemberType.RESTAURANT;

    const result = await memberService.processSignup(newMember);
    // TODO: SESSION AUTHENTICATION
    res.send(result);
  } catch (err) {
    console.log("Error, processSignup:", err);
    res.status(500).send(err);
  }
};

restaurantController.processLogin = async (req: Request, res: Response) => {
  try {
    console.log("processLogin");
    console.log("body:", req.body);
    const input: LoginInput = req.body;

    const result = await memberService.processLogin(input);
    // TODO: SESSION AUTHENTICATION
    res.send(result);
  } catch (err) {
    console.log("Error, processLogin:", err);

    if (err instanceof Errors) {
      return res.status(err.code).send(err);
    }

    return res.status(500).send({
      message: err instanceof Error ? err.message : "Something went wrong!",
    });
  }
};

export default restaurantController;
